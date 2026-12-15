# OWASP Juice Shop Setup

[Checklist](docs/checklist.pdf).

Create a test online shop to exploit vulnerabilities for learning purposes

In this walkthrough you will learn how to setup the OWASP Juice Shop that provides several security challenges to learn about exploits and how to secure those vulnerabilities. A few of those challenges will be explained in this section, with the corresponding pentest report.

:::tip

> This is for educational purposes only.

:::

## Table of Contents

0. [**Introduction**](#owasp-juice-shop-setup)
   - Overview of the guide  

1. [**Pre-requisites**](#pre-requisites)
   - What you will need before you can continue  

2. [**Quickstart**](#quickstart)
   - Installing Juice shop  

3. [**Example Challenges**](#example-challenges)
   - Some example challenges

4. [**Conclusion**](#conclusion)
   - Congratulations!

## Pre-requisites

Before you can setup the OWASP Juice shop, you need the follwing:

- nodejs:

    ```bash
        # check if nodejs is installed:
        nodejs -v 
        # if not, install it
        sudo apt install nodejs
    ```

- npm:

    ```bash
        # check if npm is installed:
        npm -v 
        # if not, install it
        sudo apt install npm
    ```

> [!Note]
> npm is a packet manager for nodejs

## Quickstart

## Setup OWASP Juice shop

### Step 1 - Clone the repository

Clone the juice shop repository:

```bash
git clone https://github.com/bkimminich/juice-shop.git
```

### Step 2 : Install Juice shop

You can view your key pairs using the foloowing command:

```bash
# change to the juice shop directory   
cd juice-shop
# run the installation
npm install 
```

### Step 3 Start Juice shop

After installation is complete, start juice shop with the following command:

```bash
# start juice shop
start 
```

Once you see "Server listening on port 3000" you can access Juice shop at `http://127.0.0.1:3000` or `http://localhost:3000`.

## Example Challenges

In this section you will find some challenges that have been solved, their pentest report and any documentation to go with it.

### Level 5 Challenges

- [Blockchain Hype](Level5-Challenges/Blockchain-Hype/Blockchain-hype.md).

- [Unsgined JWT token](Level5-Challenges/Unsigned-JWT/Unsigned-JWT.md).

- [Extra Language](Level5-Challenges/Extra-Language/Extra-Language.md).

## Conclusion

### Congratulations, you have now completed the installation of juice shop

#### You can now start looking through the shop to see how it functions and what vulnerabilities and exploits you can find and learn how to secure your own applications through these challenges
