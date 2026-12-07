#!/bin/sh
exec curl --fail --silent --show-error --max-time 5 --output /dev/null http://localhost:8080/ready
