package main

import "time"

type Testimonial struct {
	ID         int       `json:"id"`
	ClientName string    `json:"clientName"`
	Company    string    `json:"company"`
	Quote      string    `json:"quote"`
	CreatedAt  time.Time `json:"createdAt"`
}
