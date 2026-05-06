SHELL := /bin/bash
NVM_SH := $(HOME)/.nvm/nvm.sh
RUN := if [ -s "$(NVM_SH)" ]; then source "$(NVM_SH)"; fi;

.PHONY: help install bundle-install pods pods-update start ios android lint format format-check test typecheck check

help:
	@echo "__DISPLAY_NAME__ commands"
	@echo "  make install        Install npm packages"
	@echo "  make bundle-install Install local Ruby gems"
	@echo "  make pods           Install iOS pods"
	@echo "  make pods-update    Update iOS pods"
	@echo "  make start          Start Metro"
	@echo "  make ios            Run iOS app"
	@echo "  make android        Run Android app"
	@echo "  make lint           Run ESLint"
	@echo "  make format         Format files"
	@echo "  make format-check   Check formatting"
	@echo "  make test           Run tests"
	@echo "  make typecheck      Run TypeScript check"
	@echo "  make check          Run format, lint, typecheck, and test"

install:
	$(RUN) npm install

bundle-install:
	$(RUN) npm run bundle:install

pods:
	$(RUN) npm run pods

pods-update:
	$(RUN) npm run pods:update

start:
	$(RUN) npm start

ios:
	$(RUN) npm run ios

android:
	$(RUN) npm run android

lint:
	$(RUN) npm run lint

format:
	$(RUN) npm run format

format-check:
	$(RUN) npm run format:check

test:
	$(RUN) npm test

typecheck:
	$(RUN) npm run typecheck

check: format-check lint typecheck test
