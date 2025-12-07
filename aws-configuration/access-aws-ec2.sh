#!/bin/bash
cd ~/.ssh
chmod 400 "my-linux-instance-keys.pem"
ssh -i "my-linux-instance-keys.pem" ec2-user@ec2-98-80-77-77.compute-1.amazonaws.com