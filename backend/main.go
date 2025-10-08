package main

import (
	"database/sql"
	"log"
	"net/http"
	"os"

	"github.com/julienschmidt/httprouter"
	_ "github.com/lib/pq" // PostgreSQL driver
)

func main() {
	dbURL := os.Getenv("DATABASE_URL")
	if dbURL == "" {
		log.Fatal("DATABASE_URL environment variable is not set")
	}

	db, err := sql.Open("postgres", dbURL)
	if err != nil {
		log.Fatalf("Error connecting to the database: %v", err)
	}
	defer db.Close()

	if err := db.Ping(); err != nil {
		log.Fatalf("Error pinging the database: %v", err)
	}

	log.Println("Successfully connected to the database.")

	router := httprouter.New()
	handler := &Handler{DB: db}

	router.GET("/api/testimonials", handler.GetTestimonials)
	router.POST("/api/testimonials", handler.AuthMiddleware(handler.CreateTestimonial))
	router.PUT("/api/testimonials/:id", handler.AuthMiddleware(handler.UpdateTestimonial))
	router.DELETE("/api/testimonials/:id", handler.AuthMiddleware(handler.DeleteTestimonial))

	log.Println("Starting server on :8080")
	if err := http.ListenAndServe(":8080", router); err != nil {
		log.Fatalf("Error starting server: %v", err)
	}
}
