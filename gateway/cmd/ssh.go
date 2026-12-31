package main

import (
	"net"

	"golang.org/x/crypto/ssh"
)

func serveSSH(conn net.Conn, config *ssh.ServerConfig) error {
	_, channels, requests, err := ssh.NewServerConn(conn, config)
	if err != nil {
		return err
	}
	go ssh.DiscardRequests(requests)
	for channel := range channels {
		_ = channel.Reject(ssh.Prohibited, "no channels")
	}
	return nil
}
