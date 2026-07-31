import pool from "../config/db.js";

export async function executeUserAction(action, loggedInUser) {
  const { action: actionName, data = {} } = action;

  if (actionName === "list_users") {
    const result = await pool.query(`
      SELECT id, name, email, phone, city, role, created_at, updated_at
      FROM users
      ORDER BY id
    `);

    return {
      message: `Found ${result.rows.length} user(s).`,
      users: result.rows,
    };
  }

  if (actionName === "find_user") {
    if (!data.email) {
      throw new Error("Email is required to find a user.");
    }

    const result = await pool.query(
      `
      SELECT id, name, email, phone, city, role, created_at, updated_at
      FROM users
      WHERE LOWER(email) = LOWER($1)
      `,
      [data.email]
    );

    if (result.rows.length === 0) {
      throw new Error("User not found.");
    }

    return {
      message: "User found.",
      user: result.rows[0],
    };
  }

  if (loggedInUser.role !== "admin") {
    throw new Error("Only administrators can modify users.");
  }

  if (actionName === "create_user") {
    const {
      name,
      email,
      phone = null,
      city = null,
      role = "readonly",
    } = data;

    if (!name || !email) {
      throw new Error("Name and email are required.");
    }

    if (!["admin", "readonly"].includes(role)) {
      throw new Error("Role must be admin or readonly.");
    }

    const result = await pool.query(
      `
      INSERT INTO users (
        name,
        email,
        password_hash,
        phone,
        city,
        role
      )
      VALUES ($1, $2, NULL, $3, $4, $5)
      RETURNING id, name, email, phone, city, role, created_at, updated_at
      `,
      [name, email.toLowerCase(), phone, city, role]
    );

    return {
      message: "User created successfully.",
      user: result.rows[0],
    };
  }

  if (actionName === "update_user") {
    const { email } = data;

    if (!email) {
      throw new Error("Email is required to update a user.");
    }

    const updates = data.updates || {
      name: data.name,
      phone: data.phone,
      city: data.city,
      role: data.role,
    };

    if (data.field && data.value !== undefined) {
      updates[data.field] = data.value;
    }

    const allowedFields = ["name", "phone", "city", "role"];
    const fields = [];
    const values = [];

    for (const [key, value] of Object.entries(updates)) {
      if (
        allowedFields.includes(key) &&
        value !== undefined &&
        value !== null &&
        value !== ""
      ) {
        fields.push(`${key} = $${fields.length + 1}`);
        values.push(value);
      }
    }

    if (fields.length === 0) {
      throw new Error("No valid fields were provided for update.");
    }

    if (
      updates.role &&
      !["admin", "readonly"].includes(updates.role)
    ) {
      throw new Error("Role must be admin or readonly.");
    }

    values.push(email);

    const result = await pool.query(
      `
      UPDATE users
      SET ${fields.join(", ")},
          updated_at = CURRENT_TIMESTAMP
      WHERE LOWER(email) = LOWER($${values.length})
      RETURNING id, name, email, phone, city, role, created_at, updated_at
      `,
      values
    );

    if (result.rows.length === 0) {
      throw new Error("User not found.");
    }

    return {
      message: "User updated successfully.",
      user: result.rows[0],
    };
  }

  if (actionName === "delete_user") {
    if (!data.email) {
      throw new Error("Email is required to delete a user.");
    }

    const result = await pool.query(
      `
      DELETE FROM users
      WHERE LOWER(email) = LOWER($1)
        AND id <> $2
      RETURNING id, name, email, role
      `,
      [data.email, loggedInUser.id]
    );

    if (result.rows.length === 0) {
      throw new Error(
        "User not found, or you attempted to delete yourself."
      );
    }

    return {
      message: "User deleted successfully.",
      user: result.rows[0],
    };
  }

  if (actionName === "unknown") {
    throw new Error("I could not understand that command.");
  }

  throw new Error(`Unsupported action: ${actionName}`);
}