import pool from "../config/db.js";

export const getAllProjects = async () => {
  const [rows] = await pool.query("SELECT * FROM projects");
  return rows;
};

export const createProject = async (project) => {
  const { name, description, start_date, end_date, status } = project;
  const [result] = await pool.query(
    "INSERT INTO projects (name,description,start_date,end_date,status) VALUES(?,?,?,?,?), [name, description, start_date, end_date, status]"
  );
  return { id: result.insertId, data: result };
};

export const updateProject = async (id, project) => {
  const { name, description, start_date, end_date, status } = project;
  const [result] = await pool.query(
    "UPDATE projects SET name = ?, description = ?, start_date = ?, end_date = ?, status = ? WHERE id = ?",
    [name, description, start_date, end_date, status, id]
  );
  return result;
};

export const deleteProject = async (id) => {
  const [result] = await pool.query("DELETE FROM projects WHERE id = ?", [id]);
  return result;
};
