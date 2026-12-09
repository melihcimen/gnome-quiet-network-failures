import GLib from 'gi://GLib';
import GLib from 'gi://GLib';
import NM from 'gi://NM';

import {Extension, InjectionManager} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as NetworkStatus from 'resource:///org/gnome/shell/ui/status/network.js';

// The stock network indicator notifies on every device FAILED state, including
// NetworkManager's own autoconnect attempts and networks that drop out from
// under an active connection. Only let the notification through if the user
// started a connection from the shell recently. 90 s covers an 802.1X
// handshake plus NetworkManager's 45 s DHCP timeout.
const USER_ACTIVATION_WINDOW_US = 90 * GLib.USEC_PER_SEC;

export default class QuietNetworkFailuresExtension extends Extension {
    enable() {
        this._injections = new InjectionManager();
        this._lastUserActivation = -Infinity;

        // Inside gnome-shell these are only called from the network menus and
        // the VPN toggle, i.e. in response to a click.
        const markUserActivation = () => {
            this._lastUserActivation = GLib.get_monotonic_time();
        };
        for (const method of ['activate_connection_async', 'add_and_activate_connection_async']) {
            this._injections.overrideMethod(NM.Client.prototype, method,
                original => function (...args) {
                    markUserActivation();
                    return original.apply(this, args);
                });
        }

        const isUserInitiated = () =>
            GLib.get_monotonic_time() - this._lastUserActivation < USER_ACTIVATION_WINDOW_US;
        this._injections.overrideMethod(NetworkStatus.Indicator.prototype, '_onActivationFailed',
            original => function (...args) {
                if (isUserInitiated())
                    original.apply(this, args);
            });
    }

    disable() {
        this._injections.clear();
        this._injections = null;
    }
}
