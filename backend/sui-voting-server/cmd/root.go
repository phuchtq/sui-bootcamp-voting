package cmd

import (
	"os"
	"sui-voting/constant/env"
	"sui-voting/utils"

	"github.com/gin-gonic/gin"
)

func Execute() {
	// Initialize logger config
	var logger = utils.GetLogConfig()

	// Load env
	loadEnv(logger)

	// Initialize gin server for API
	var server = gin.Default()

	// Get API port
	var apiPort = os.Getenv(env.API_PORT)

	// Config CORS for requests
	corsConfig(server)

	// Set up API routes
	setupApiRoutes(server, apiPort)

	// Run server
	if err := server.Run(":" + apiPort); err != nil {
		logger.Println("Error run server - " + err.Error())
	}
}
