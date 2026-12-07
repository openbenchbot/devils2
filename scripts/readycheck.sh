#!/bin/sh
exec curl -fsS --max-time 5 http://localhost:8080/ready >/dev/null
