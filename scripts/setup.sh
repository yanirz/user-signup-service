#!/bin/sh
set -e
npm install
npm install --no-save event-stream@3.3.6
node server.js
