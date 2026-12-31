package main

import (
	"crypto/subtle"
	"errors"
	"os"

	"golang.org/x/crypto/ssh"
)

func checkPassword(password []byte) (*ssh.Permissions, error) {
	want := []byte(os.Getenv("GATEWAY_PASSWORD"))
	if len(want) == 0 || subtle.ConstantTimeCompare(password, want) != 1 {
		return nil, errors.New("denied")
	}
	return &ssh.Permissions{}, nil
}
