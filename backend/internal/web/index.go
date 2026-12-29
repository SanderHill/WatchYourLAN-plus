package web

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

func indexHandler(c *gin.Context) {

	file, err := pubFS.ReadFile("public/index.html")
	if err != nil {
		c.String(http.StatusInternalServerError, "Frontend is not built. Run `make build` in frontend/ and rebuild.")
		return
	}

	// Asset names contain a hash, so only this page has to be revalidated
	c.Header("Cache-Control", "no-cache")
	c.Data(http.StatusOK, "text/html; charset=utf-8", file)
}
