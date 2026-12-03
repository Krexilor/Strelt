.PHONY: install dev web build clean

install:
	npm install

dev:
	npm run tauri dev

web:
	npm run dev

build:
	npm run tauri build

clean:
	rm -rf dist node_modules src-tauri/target
