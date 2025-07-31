# Credentials Folder

## Security Guidelines

- **Private Keys:** All private keys (e.g., `Team5Key.pem`) are stored securely in the `/pem` directory and are not committed to version control.
- **Database Credentials:** Database usernames and passwords are stored in environment variables and are not exposed in the codebase.
- **Access Control:** Only authorized team members have access to the AWS EC2 instance and RDS database. Credentials are rotated if a member leaves the team.
- **Sensitive Information:** All sensitive information (keys, passwords) is shared securely and never posted in public channels or repositories.

## Contact Information

## Team

| Student | Full Name             | SFSU Email             | GitHub Username      | Discord Username      | Role(s)                      |
|:-------:|:---------------------:|:----------------------:|:--------------------:|:---------------------:|:-----------------------------:|
|    #1   | Stella Parker         | <sparker11@sfsu.edu>     | @whoIsStella         | latchkeykid           | Team-lead / Backend-Lead/GitHub Master/Scrum Master |
|    #3   | Nathaniel Moreno      | <nmoreno@sfsu.edu>       | @NateM03             | ba_daniels            | Database Administrator        |
|    #4   | Fatma Almosawi        | <falmosawi@sfsu.edu>     | @fatma-al            | fatma.almosawi        | Scrum Master                  |
|    #5   | Krishna Shenoy        | <920875953@sfsu.edu>     | @krishs44            | krishnashenoy_71520   | Technical Writer              |
|    #6   | Juan Daniel Ramirez   | <jramirez9@sfsu.edu>     | @JuanDanielRamirez   | juanramirez_05991     | Frontend Lead                 |
|    #7   | Julianna Embalzado    | <eembalzado@mail.sfsu.edu> | julianna-embalzado | jejemon6201           | Software Architect            |

---

## Tutorial: Accessing Your Project on AWS

This document provides instructions for accessing the CSC 648.848.05 project instance, PostgreSQL database, and Next.js application running on Amazon Web Services (AWS).

## Prerequisites for Access

* **An SSH Client:**
  * **Linux/macOS:** Built-in `ssh` command in your terminal.
  * **Windows:** Git Bash (recommended), Windows Subsystem for Linux (WSL), or the built-in OpenSSH client in PowerShell/CMD.

---

## Part 1: SSH Access to the EC2 Instance

This section explains how to securely log in to the EC2 instance where the application code resides.

###

### EC2 Instance Details

* **Public IP Address/DNS:** `[EC2 Instance's Current Public IP/DNS, ec2-52-52-40-129.us-west-1.compute.amazonaws.com]`
  * *(Note: This might change if the instance is stopped and restarted.)*
* **Username:** `ubuntu` (default for Ubuntu AMIs)

### Professor's Steps

1. **Downlod the file inside of the folder /pem named 'Team5Key.pem'**
2. **Open your terminal** (Git Bash, WSL, or native SSH client).
3. **Make sure your private key has correct permissions:**

    ```bash
    chmod 400 Team5Key.pem
    ```

    *(This is crucial for security and SSH to accept the key.)*
4. **Execute the SSH command:**

<details>
  <summary>Click to reveal the spoiler!</summary>
     ```bash
    ssh -i "Team5Key.pem" ubuntu@ec2-52-52-40-129.us-west-1.compute.amazonaws.com
    ```
</details>

5. **First-time connection:** You may be asked to confirm the authenticity of the host. Type `yes` and press Enter.

Upon successful connection, your terminal prompt will change to something like `ubuntu@ip-172-31-25-40:~$` indicating you are now logged into the EC2 instance.

5. **If a Next.js Server Is Already Running**

    * SSH into your EC2 instance.

---

## Part 2: Accessing the PostgreSQL Database from EC2

A dedicated application user (`special_usr`) has been created for secure access.

### Database Details

* **RDS Endpoint:** `database-1.cdkeii4im82t.us-west-1.rds.amazonaws.com`
* **Port:** `5432`
* **Application Database Name:** `fuck_amazon`
* **Application Database User:** `special_usr`
* **Application Database User Password:** `i_fucking_hate_amzn`

### Steps (from the EC2 Instance)

1. **Make sure you are SSH'd into the EC2 instance** (as per Part 1).
2. **Use the `psql` command to connect:**

    ```bash
    psql -h database-1.cdkeii4im82t.us-west-1.rds.amazonaws.com -p 5432 -U special_usr -d fuck_amazon
    ```

3. **Enter the password when prompted:**
    Ex.
    Password for user special_usr:

    Type `i_fucking_hate_amzn` and press Enter. Characters will not appear.
4. **Verification:** Upon successful connection, the prompt will change to `fuck_amazon=>`. You can run a simple query to test:

    ```sql
    SELECT NOW();
    ```

    To exit the `psql` prompt, type `\q` and press Enter or use control-D.

---

## Part 3: Running and Accessing the Next.js Site

The Next.js application code is located on the EC2 instance.

### From the EC2 Instance and Local Browser

1. **Make sure you are SSH'd into the EC2 instance.**

2. **Navigate to the Next.js project directory:**

    ```bash
    cd ~/csc648-848-01-su25-T05/pplication/frontend/about/
    ```

3. **Install/Verify Dependencies(optional):** While they should be installed, it's good practice to ensure they are up-to-date:

    ```bash
    npm install
    ```

4. **Run the Next.js server:**

   ## Running the Next.js Application on Your EC2 Instance (Production)

1. **Create a Production Build**  
    While inside your application folder, run:

    bash

    CopyEdit

    `npm run build`

2. **Start the App in the Background (Production Mode)**  
    Use `nohup` to run the server in the background and log output:

    `nohup npm run start > output.log 2>&1 &`

    * This will start the server in production mode and redirect all output to `output.log`.

    * You can safely close your SSH session; the app will keep running.

3. **Check If the Website Is Running**

    * In your **local browser**, visit:

        `http://52.52.40.129:3000/`

    * The About page (or homepage) should load.

    This command will typically start the server on `http://localhost:3000` *on the EC2 instance*. You will see output indicating the server has started. The process will continue to run in your SSH session.

4. **Access the Website from Your Local Browser:**
    * Open your web browser on your **local machine**.
    * In the address bar, type the **Public IP Address/DNS of your EC2 instance**, followed by the Next.js port (default 3000):

        ```
        http://52.52.40.129:3000/about
        ```

    * The about page should now load in your browser.

5. * Find the running Next.js process:

        `ps aux | grep next`

    * Locate the correct **process ID (PID)** (look for the line with `npm run start` or `next start`).

    * Stop the running server by replacing `<processID>` with the actual PID:

        `kill -9 <processID>`

6. **Notes**

    * To stop the server in the future, repeat the above process (`ps aux | grep next`, then `kill -9`).

---

**Credentials Folder:** 🎯 Target locked!. This folder is the vault that holds the keys to the
kingdom—**do not** rename it, or you might open a portal to chaos! The CTO has a sixth sense for these things,
and we’d hate to see what happens if this folder goes rogue. Stay tuned for more secrets when we hit Milestone 1! 🔐

---
