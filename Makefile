SHELL := /bin/bash
NVM_SH := $(HOME)/.nvm/nvm.sh
RUN := if [ -s "$(NVM_SH)" ]; then source "$(NVM_SH)"; fi;
JDK17_HOME := /opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home
ANDROID_ENV := JAVA_HOME=$(JDK17_HOME) ANDROID_HOME=$(HOME)/Library/Android/sdk ANDROID_SDK_ROOT=$(HOME)/Library/Android/sdk PATH=$(JDK17_HOME)/bin:$(HOME)/Library/Android/sdk/platform-tools:$(HOME)/Library/Android/sdk/emulator:$$PATH
ADB := $(HOME)/Library/Android/sdk/platform-tools/adb

.PHONY: help install bundle-install pods pods-update start ios android android-debug android-reverse android-metro android-run lint format format-check test typecheck check

help:
	@echo "Personal Workout commands"
	@echo "  make install        Install npm packages"
	@echo "  make bundle-install Install local Ruby gems"
	@echo "  make pods           Install iOS pods"
	@echo "  make pods-update    Update iOS pods"
	@echo "  make start          Start Metro"
	@echo "  make ios            Run iOS app"
	@echo "  make android        Run Android app"
	@echo "  make android-debug  Build Android debug APK"
	@echo "  make android-reverse Route emulator to Metro"
	@echo "  make android-metro  Start Metro for Android"
	@echo "  make android-run    Reverse Metro and run Android"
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
	$(RUN) $(ANDROID_ENV) npm run android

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

android-debug:
	$(RUN) cd android && $(ANDROID_ENV) ./gradlew assembleDebug

android-reverse:
	$(ADB) reverse tcp:8081 tcp:8081

android-metro:
	$(RUN) npm start -- --reset-cache

android-run: android-reverse
	$(RUN) $(ANDROID_ENV) npm run android -- --no-packager
