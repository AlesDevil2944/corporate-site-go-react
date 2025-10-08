package main

import (
	"database/sql"
	"encoding/json"
	"log"
	"net/http"
	"os"
	"strconv"

	"github.com/julienschmidt/httprouter"
)

type Handler struct {
	DB *sql.DB
}

func (h *Handler) GetTestimonials(w http.ResponseWriter, r *http.Request, _ httprouter.Params) {
	rows, err := h.DB.Query("SELECT id, client_name, company, quote, created_at FROM testimonials ORDER BY created_at DESC")
	if err != nil {
		http.Error(w, "Failed to fetch testimonials", http.StatusInternalServerError)
		log.Printf("Error querying testimonials: %v", err)
		return
	}
	defer rows.Close()

	testimonials := []Testimonial{}
	for rows.Next() {
		var t Testimonial
		if err := rows.Scan(&t.ID, &t.ClientName, &t.Company, &t.Quote, &t.CreatedAt); err != nil {
			http.Error(w, "Failed to scan testimonial", http.StatusInternalServerError)
			log.Printf("Error scanning testimonial row: %v", err)
			return
		}
		testimonials = append(testimonials, t)
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(testimonials)
}

func (h *Handler) CreateTestimonial(w http.ResponseWriter, r *http.Request, _ httprouter.Params) {
	var t Testimonial
	if err := json.NewDecoder(r.Body).Decode(&t); err != nil {
		http.Error(w, "Invalid request body", http.StatusBadRequest)
		return
	}

	err := h.DB.QueryRow(
		"INSERT INTO testimonials (client_name, company, quote) VALUES ($1, $2, $3) RETURNING id, created_at",
		t.ClientName, t.Company, t.Quote,
	).Scan(&t.ID, &t.CreatedAt)

	if err != nil {
		http.Error(w, "Failed to create testimonial", http.StatusInternalServerError)
		log.Printf("Error inserting testimonial: %v", err)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(t)
}

func (h *Handler) UpdateTestimonial(w http.ResponseWriter, r *http.Request, ps httprouter.Params) {
	id, err := strconv.Atoi(ps.ByName("id"))
	if err != nil {
		http.Error(w, "Invalid testimonial ID", http.StatusBadRequest)
		return
	}

	var t Testimonial
	if err := json.NewDecoder(r.Body).Decode(&t); err != nil {
		http.Error(w, "Invalid request body", http.StatusBadRequest)
		return
	}

	_, err = h.DB.Exec(
		"UPDATE testimonials SET client_name = $1, company = $2, quote = $3 WHERE id = $4",
		t.ClientName, t.Company, t.Quote, id,
	)

	if err != nil {
		http.Error(w, "Failed to update testimonial", http.StatusInternalServerError)
		log.Printf("Error updating testimonial: %v", err)
		return
	}

	w.WriteHeader(http.StatusOK)
}

func (h *Handler) DeleteTestimonial(w http.ResponseWriter, r *http.Request, ps httprouter.Params) {
	id, err := strconv.Atoi(ps.ByName("id"))
	if err != nil {
		http.Error(w, "Invalid testimonial ID", http.StatusBadRequest)
		return
	}

	_, err = h.DB.Exec("DELETE FROM testimonials WHERE id = $1", id)
	if err != nil {
		http.Error(w, "Failed to delete testimonial", http.StatusInternalServerError)
		log.Printf("Error deleting testimonial: %v", err)
		return
	}

	w.WriteHeader(http.StatusNoContent)
}

func (h *Handler) AuthMiddleware(next httprouter.Handle) httprouter.Handle {
	return func(w http.ResponseWriter, r *http.Request, ps httprouter.Params) {
		apiKey := os.Getenv("ADMIN_API_KEY")
		if apiKey == "" {
			log.Println("Warning: ADMIN_API_KEY is not set. Auth is disabled.")
			next(w, r, ps)
			return
		}

		providedKey := r.Header.Get("X-API-Key")
		if providedKey != apiKey {
			http.Error(w, "Unauthorized", http.StatusUnauthorized)
			return
		}

		next(w, r, ps)
	}
}
