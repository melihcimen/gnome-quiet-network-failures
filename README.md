<p align="center"><img src="assets/logo.png" width="128" alt=""></p>

# Quiet Network Failures

A GNOME Shell extension that stops the "Connection failed" notification
when you did not ask for a connection.

GNOME shows "Connection failed" every time a network device fails. Most of
these are not caused by you: NetworkManager retries a saved network in the
background, or a network goes out of range. Since GNOME 46 there is no
setting to turn these notifications off.

With this extension:

- If you pick a network (or a VPN) from the top bar and it fails, you still
  get the notification.
- If NetworkManager fails on its own, you do not.

"You picked it" means you started a connection from the shell in the last
90 seconds. That is long enough for a slow 802.1X login plus a DHCP timeout.

## Install

From [extensions.gnome.org](https://extensions.gnome.org/) (search for
"Quiet Network Failures"), or by hand:

```sh
git clone https://github.com/melihcimen/gnome-quiet-network-failures.git
cd gnome-quiet-network-failures
make install
```

Then log out and log back in, and turn the extension on:

```sh
gnome-extensions enable quiet-network-failures@melihcimen.github.io
```

## Remove

```sh
make uninstall
```

## How it works

The extension wraps two methods:

- `NM.Client.activate_connection_async` and
  `add_and_activate_connection_async`: inside GNOME Shell these are only
  called when you click something in the network or VPN menu, so the
  extension notes the time.
- `_onActivationFailed` in the network indicator: it only lets the
  notification through if that time is less than 90 seconds ago.

Nothing else is changed. Turning the extension off restores the normal
behavior.

## Compatibility

Tested on GNOME Shell 50 (Ubuntu). It may work on 45 to 49, but I have not
tested those. Bug reports are welcome.

## License

GPL-2.0-or-later. See [LICENSE](LICENSE).
