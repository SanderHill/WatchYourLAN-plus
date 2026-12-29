package api

import (
	"io"
	"log/slog"
	"net/http"

	"github.com/gin-gonic/gin"

	"github.com/aceberg/WatchYourLAN/internal/check"
	"github.com/aceberg/WatchYourLAN/internal/conf"
	"github.com/aceberg/WatchYourLAN/internal/static"
)

const maxStaticSize = 1 << 20

// getStatic godoc
// @Summary      Get static IP assignments
// @Description  Retrieve the static IP assignments received from the router, and its own address
// @Tags         static
// @Produce      json
// @Success      200  {array}   static.Entry
// @Router       /static [get]
func getStatic(c *gin.Context) {
	entries, err := static.Load(conf.AppConfig.DirPath)
	check.IfError(err)
	c.IndentedJSON(http.StatusOK, static.WithGateway(entries))
}

// saveStatic godoc
// @Summary      Replace static IP assignments
// @Description  Send a dnsmasq configuration, its `dhcp-host=MAC,IP,name` lines replace the saved list
// @Description  A text without any usable line is refused and keeps the saved list
// @Tags         static
// @Accept       plain
// @Produce      json
// @Param        config  body      string  true  "dnsmasq configuration"
// @Success      200     {integer} int     "Number of assignments"
// @Failure      400     {string}  string  "Bad request"
// @Failure      500     {string}  string  "Could not save"
// @Router       /static [post]
func saveStatic(c *gin.Context) {
	body, err := io.ReadAll(http.MaxBytesReader(c.Writer, c.Request.Body, maxStaticSize))
	if err != nil {
		c.IndentedJSON(http.StatusBadRequest, "Could not read the request")
		return
	}

	entries := static.Parse(string(body))
	if len(entries) == 0 {
		c.IndentedJSON(http.StatusBadRequest, "No dhcp-host lines with a MAC and an IP found")
		return
	}

	if err = static.Save(conf.AppConfig.DirPath, entries); err != nil {
		check.IfError(err)
		c.IndentedJSON(http.StatusInternalServerError, "Could not save")
		return
	}

	slog.Info("Static IP assignments received", "count", len(entries))
	c.IndentedJSON(http.StatusOK, len(entries))
}
