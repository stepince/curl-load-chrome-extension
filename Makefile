NAME := curl-load-workspace-launcher
VERSION := $(shell node -p "require('./manifest.json').version")
OUT := dist/$(NAME)-$(VERSION).zip

SOURCES := manifest.json config.js options.html options.js popup.html popup.js styles.css icons

.PHONY: build clean

build: $(OUT)

$(OUT): $(SOURCES)
	rm -rf dist
	mkdir -p dist
	zip -r $(OUT) $(SOURCES) -x ".*"
	@echo "Built $(OUT)"

clean:
	rm -rf dist