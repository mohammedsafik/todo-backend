const db = require("../config/db");

exports.getTodos = (req, res) => {
  db.query("SELECT * FROM todos", (err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result);
  });
};

exports.createTodo = (req, res) => {
  const { title } = req.body;

  db.query(
    "INSERT INTO todos(title) VALUES(?)",
    [title],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Todo Created",
      });
    }
  );
};

exports.updateTodo = (req, res) => {
  const { id } = req.params;

  db.query(
    "UPDATE todos SET completed = NOT completed WHERE id = ?",
    [id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Todo Updated",
      });
    }
  );
};

exports.deleteTodo = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM todos WHERE id=?",
    [id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Todo Deleted",
      });
    }
  );
};