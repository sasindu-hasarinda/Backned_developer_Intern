CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('admin', 'user') NOT NULL DEFAULT 'user',
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS blogs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  content TEXT NOT NULL,
  summary TEXT NOT NULL,
  user_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_blogs_user
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- index on blogs.user_id (safe)
SET @idx_user := (
  SELECT COUNT(1)
  FROM information_schema.statistics
  WHERE table_schema = DATABASE()
    AND table_name = 'blogs'
    AND index_name = 'idx_blogs_user_id'
);

SET @sql_user := IF(
  @idx_user = 0,
  'CREATE INDEX idx_blogs_user_id ON blogs(user_id)',
  'SELECT 1'
);

PREPARE stmt_user FROM @sql_user;
EXECUTE stmt_user;
DEALLOCATE PREPARE stmt_user;

-- index on blogs.created_at (safe)
SET @idx_created := (
  SELECT COUNT(1)
  FROM information_schema.statistics
  WHERE table_schema = DATABASE()
    AND table_name = 'blogs'
    AND index_name = 'idx_blogs_created_at'
);

SET @sql_created := IF(
  @idx_created = 0,
  'CREATE INDEX idx_blogs_created_at ON blogs(created_at)',
  'SELECT 1'
);

PREPARE stmt_created FROM @sql_created;
EXECUTE stmt_created;
DEALLOCATE PREPARE stmt_created;
