package db

import (
	"database/sql"
	"errors"
	"log"
	"sui-voting/constant/noti"
	db_server "sui-voting/repository/db_server"

	_ "github.com/lib/pq"
)

var (
	cnn *sql.DB
)

// Database connection
func ConnectDB(logger *log.Logger, server db_server.ISQLServer) (*sql.DB, error) {
	if cnn != nil {
		return cnn, nil
	}

	var err error

	cnn, err = sql.Open(server.GetSQLServer(), server.GetCnnStr())

	if err != nil {
		logger.Println(noti.DB_CONNECTION_ERR_MSG + err.Error())
		return nil, errors.New(noti.INTERNALL_ERR_MSG)
	}

	return cnn, nil
}
