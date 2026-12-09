UUID = quiet-network-failures@melihcimen.github.io
DEST = $(HOME)/.local/share/gnome-shell/extensions/$(UUID)

.PHONY: install uninstall zip

install:
	mkdir -p $(DEST)
	cp $(UUID)/extension.js $(UUID)/metadata.json $(DEST)/

uninstall:
	rm -rf $(DEST)

zip:
	mkdir -p dist && rm -f dist/$(UUID).shell-extension.zip
	cd $(UUID) && zip -q ../dist/$(UUID).shell-extension.zip extension.js metadata.json
