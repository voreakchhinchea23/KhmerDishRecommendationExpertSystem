# Khmer Dish Recommendation Expert System

A Flask and MySQL web application that recommends Khmer dishes from ingredients selected by the user. The system compares the selected ingredients with recipe rules stored in MySQL, calculates a confidence score, and presents the best matching dishes.

The interface is primarily written in Khmer and includes ingredient discovery, dish recommendations, step-by-step recipes, image uploads, authentication, and role-based administration.

## Features

- Select ingredients and see the selection immediately in a numbered sidebar
- Search and filter ingredients by category
- Recommend matching dishes using an inference engine and confidence scores
- Browse and search the Khmer dish catalog
- Read ingredients and cooking instructions in a step-by-step layout
- Create, edit, and delete dishes
- Upload dish images from local storage
- Manage ingredients and dish categories
- User authentication and role-based permissions
- Manage users, roles, and permissions
- Responsive interface for desktop, tablet, and mobile

## Technology

- Python 3
- Flask 2.3
- Jinja templates
- MySQL
- SQLAlchemy and Flask-Migrate
- Flask-Login
- Flask-WTF and WTForms
- Bootstrap 5
- HTML, CSS, and JavaScript

## Project structure

```text
KhmerDishExpertSystem/
├── app/
│   ├── forms/              # WTForms form definitions
│   ├── models/             # SQLAlchemy models
│   ├── routes/             # Flask blueprints and routes
│   ├── services/           # Application and inference logic
│   ├── static/
│   │   ├── css/
│   │   ├── js/
│   │   └── uploads/dishes/ # Locally uploaded dish images
│   └── templates/          # Jinja page templates
├── migrations/             # Flask-Migrate/Alembic files
├── mysql/
│   └── khmer_dish_db.sql   # Database structure and sample data
├── config.py
├── extensions.py
├── requirements.txt
└── run.py
```

## Prerequisites

Install the following software before starting:

- Python 3.10 or newer
- MySQL Server 8 or newer
- Git

The commands below use PowerShell on Windows. Equivalent macOS/Linux activation commands are also provided.

## Installation

### 1. Clone the repository

```powershell
git clone https://github.com/voreakchhinchea23/KhmerDishRecommendationExpertSystem.git
cd KhmerDishRecommendationExpertSystem
```

### 2. Create a virtual environment

Windows PowerShell:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

If PowerShell blocks the activation script, run this once in the current terminal:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\.venv\Scripts\Activate.ps1
```

macOS or Linux:

```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Install dependencies

```powershell
python -m pip install --upgrade pip
pip install -r requirements.txt
```

If `mysqlclient` fails to build on your computer, the application can still use the included `PyMySQL` driver through the connection URL shown below.

### 4. Create and import the MySQL database

The SQL dump creates the `khmer_dish_db` database, tables, relationships, permissions, and sample Khmer dish data.

From a terminal with the MySQL client available:

```powershell
mysql -u root -p < mysql/khmer_dish_db.sql
```

Alternatively:

1. Open phpMyAdmin or MySQL Workbench.
2. Choose the import/open SQL file option.
3. Select `mysql/khmer_dish_db.sql`.
4. Execute the script.

The SQL file uses the `utf8mb4` character set so Khmer text is stored correctly.

### 5. Configure environment variables

Create a `.env` file in the project root:

```dotenv
SECRET_KEY=replace-this-with-a-long-random-value
DATABASE_URL=mysql+pymysql://root:YOUR_MYSQL_PASSWORD@localhost/khmer_dish_db
UPLOAD_FOLDER=app/static/uploads/dishes
```

If the MySQL `root` account has no password:

```dotenv
DATABASE_URL=mysql+pymysql://root@localhost/khmer_dish_db
```

For a safer local setup, create a dedicated MySQL user:

```sql
CREATE USER 'khmer_dish_user'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON khmer_dish_db.* TO 'khmer_dish_user'@'localhost';
FLUSH PRIVILEGES;
```

Then use:

```dotenv
DATABASE_URL=mysql+pymysql://khmer_dish_user:your_password@localhost/khmer_dish_db
```

Do not commit real passwords or production secret keys to Git.

### 6. Run the application

Make sure MySQL is running, activate the virtual environment, and execute:

```powershell
python run.py
```

Open:

```text
http://127.0.0.1:5000
```

Stop the development server with `Ctrl+C`.

## Database migrations

The included SQL dump is the easiest way to install the complete sample database.

For future model changes, Flask-Migrate can generate and apply migrations:

```powershell
flask --app run.py db migrate -m "Describe the database change"
flask --app run.py db upgrade
```

Always back up important data before applying database migrations.

## Image storage

Dish images are stored locally in:

```text
app/static/uploads/dishes/
```

The database stores only the image filename and MIME type. Local storage is suitable for development, university demonstrations, and single-server deployments. A production system deployed across multiple servers should use object storage such as Amazon S3, Cloudinary, or Cloudflare R2.

Uploaded files are limited to 8 MB by the application configuration. Supported extensions are JPG, JPEG, PNG, and GIF.

## How recommendations work

1. The user selects available ingredients.
2. The inference engine loads dishes and their ingredient relationships from MySQL.
3. It counts how many selected ingredients match each dish.
4. The match ratio is combined with the dish confidence value.
5. Dishes meeting the minimum confidence threshold are sorted and displayed.

This is a server-rendered Flask application and does not require a REST API. An API can be added later if the system needs a mobile client or a separate frontend.

## Troubleshooting

### `DATABASE_URL not set`

Confirm that `.env` exists in the project root and contains a valid `DATABASE_URL`.

### MySQL connection refused

- Confirm that the MySQL service is running.
- Check the host, username, password, port, and database name.
- Confirm that the configured user has access to `khmer_dish_db`.

### Khmer text is unreadable

Import the supplied SQL file without changing its encoding. The database and tables should use `utf8mb4` with `utf8mb4_unicode_ci`.

### Uploaded image is not displayed

- Confirm that `app/static/uploads/dishes` exists.
- Confirm that the application has permission to write to that directory.
- Check that `UPLOAD_FOLDER` points to the correct location.

## Development notes

- The Flask development server is intended for local development, not public production use.
- Change the default secret key before deployment.
- Keep `.env`, database passwords, and other secrets outside source control.
- Back up the MySQL database and uploaded images separately.

## License

This project was created for educational purposes. Add a license file if you plan to distribute or reuse it publicly.
