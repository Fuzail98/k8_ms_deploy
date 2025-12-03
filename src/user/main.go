package main

import (
	"encoding/json"
	"net/http"
)

type User struct {
	Name string `json:"name"`
}

func userHandler(w http.ResponseWriter, r *http.Request) {
	// Allow CORS
	w.Header().Set("Access-Control-Allow-Origin", "*")
	u := User{Name: "Fuzail Shareef"}
	json.NewEncoder(w).Encode(u)
}

func main() {
	http.HandleFunc("/user", userHandler)
	http.ListenAndServe(":4002", nil)
}
