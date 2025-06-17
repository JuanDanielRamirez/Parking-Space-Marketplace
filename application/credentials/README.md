# Credentials Folder


## Overview

This folder **MUST** contain essential tutorials, credentials, and information for the CTO or other authorized members of the 
company to securely access various components of the application. Please follow the instructions carefully to ensure 
proper access and management of the infrastructure. The `GitHub Master` or the `Technical Writer` are responsible for keeping this section 
up to date with the latest information.

## Contents

- **SSH Access to Cloud Server**
  - Guide on how to securely connect to the cloud server via SSH.
  - Includes instructions on key management, login procedures, PEM files (if needed), and troubleshooting common issues.

## Prerequisites for SSH Access to Cloud Server and Database

- **SSH Access to Database**
  - Tutorial for accessing the database server securely using SSH.
  - Details on database credentials, security best practices, and maintaining access logs.

- **API Keys and Secret Management**
  - Instructions on how to securely store, retrieve, and rotate API keys and other sensitive secrets.
  - Includes guidance on using vaults or environment variables for enhanced security.

## Security Guidelines

- **Access Control**
  - Make sure that only authorized personnel have access to the credentials in this folder.
  - Regularly review and update access permissions to maintain security.

- **Key Rotation**
  - Follow the recommended practices for rotating SSH keys, API keys, and other sensitive credentials.
  - Update the documentation in this folder whenever changes are made.

- **Incident Reporting**
  - Report any suspicious activity or potential security breaches immediately.
  - Follow the company's incident response procedures as outlined in the security policy.

## Contact Information

If you encounter any issues or require additional access, please contact the CTO or the designated team member 
responsible for cloud instance management. Make sure all communications are secure and adhere to the team's security protocols.


# Tutorial: Accessing Your Project on AWS for Professor [Professor's Name]

This document provides instructions for accessing the CSC 648.848.05 project instance, PostgreSQL database, and Next.js application running on Amazon Web Services (AWS).


## Prerequisites for Access:

* **An SSH Client:**
    * **Linux/macOS:** Built-in `ssh` command in your terminal.
    * **Windows:** Git Bash (recommended), Windows Subsystem for Linux (WSL), or the built-in OpenSSH client in PowerShell/CMD.

---

## Part 1: SSH Access to the EC2 Instance

This section explains how to securely log in to the EC2 instance where the application code resides.

### 


### EC2 Instance Details:

* **Public IP Address/DNS:** `[EC2 Instance's Current Public IP/DNS, ec2-52-52-40-129.us-west-1.compute.amazonaws.com]`
    * *(Note: This might change if the instance is stopped and restarted.)*
* **Username:** `ubuntu` (default for Ubuntu AMIs)

### Professor's Steps:

1.  **Open your terminal** (Git Bash, WSL, or native SSH client).
2.  **Navigate to the directory containing your SSH private key (`id_rsa`).** (e.g., `cd ~/.ssh/` or `cd /c/Users/YourUser/.ssh/` in Git Bash).
3.  **Make sure your private key has correct permissions:**
    ```bash
    chmod 400 id_rsa
    ```
    *(This is crucial for security and SSH to accept the key.)*
4.  **Execute the SSH command:**

<details>
  <summary>Click to reveal the spoiler!</summary>
     ```bash
    ssh -i "id_rsa" ubuntu@[Your EC2 Instance's Current Public IP/DNS]
    ```
</details>

5.  **First-time connection:** You may be asked to confirm the authenticity of the host. Type `yes` and press Enter.

Upon successful connection, your terminal prompt will change to something like `ubuntu@ip-172-31-25-40:~$` indicating you are now logged into the EC2 instance.

---

## Part 2: Accessing the PostgreSQL Database from EC2

A dedicated application user (`special_usr`) has been created for secure access.

### Database Details:

* **RDS Endpoint:** `database-1.cdkeii4im82t.us-west-1.rds.amazonaws.com`
* **Port:** `5432`
* **Application Database Name:** `fuck_amazon`
* **Application Database User:** `special_usr`
* **Application Database User Password:** `i_fucking_hate_amzn`

### Steps (from the EC2 Instance):

1.  **Make sure you are SSH'd into the EC2 instance** (as per Part 1).
2.  **Use the `psql` command to connect:**
    ```bash
    psql -h database-1.cdkeii4im82t.us-west-1.rds.amazonaws.com -p 5432 -U special_usr -d fuck_amazon
    ```
3.  **Enter the password when prompted:**
    ```
    Password for user special_usr:
    ```
    Type `i_fucking_hate_amzn` and press Enter. Characters will not appear.
4.  **Verification:** Upon successful connection, the prompt will change to `fuck_amazon=>`. You can run a simple query to test:
    ```sql
    SELECT NOW();
    ```
    To exit the `psql` prompt, type `\q` and press Enter.

---

## Part 3: Running and Accessing the Next.js Site

The Next.js application code is located on the EC2 instance. You can run it in development mode for easy testing.


### Professor's Steps (from the EC2 Instance and Local Browser):

1.  **Make sure you are SSH'd into the EC2 instance.**

2.  **Navigate to the Next.js project directory:**
    ```bash
    cd ~/csc648-848-01-su25-T05/application/frontend/about/src
    ```
3.  **Install/Verify Dependencies:** While they should be installed, it's good practice to ensure they are up-to-date:
    ```bash
    npm install
    ```
4.  **Run the Next.js development server:**
    ```bash
    npm run dev
    ```
    This command will typically start the server on `http://localhost:3000` *on the EC2 instance*. You will see output indicating the server has started. The process will continue to run in your SSH session.

5.  **Access the Website from Your Local Browser:**
    * Open your web browser on your **local machine**.
    * In the address bar, type the **Public IP Address/DNS of your EC2 instance**, followed by the Next.js port (default 3000):
        ```
        http://52.52.40.129:3000/about
        ```
        *Example: `http://ec2-52-52-40-129.us-west-1.compute.amazonaws.com:3000`*

    * The about page should now load in your browser.

6.  **To Stop the Next.js Server:**
    * Go back to your SSH terminal where `npm run dev` is running.
    * Press `Ctrl + C` to stop the process.


--- 

**Credentials Folder:** 🎯 Target locked!. This folder is the vault that holds the keys to the 
kingdom—**do not** rename it, or you might open a portal to chaos! The CTO has a sixth sense for these things, 
and we’d hate to see what happens if this folder goes rogue. Stay tuned for more secrets when we hit Milestone 1! 🔐


---



