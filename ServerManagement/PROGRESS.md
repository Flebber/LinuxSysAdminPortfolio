# Server Management
In this document, I will share actions/errors that i made/encountered whilst creating, maintaining and altering servers. 
This document will show general server actions like server creation, dashboarding etc, whereas the more specific procedures will be recorded in their respective folders: 
(<a href="../GeneralSkills/DebuggingTroubleshooting/PROGRESS.md">Debugging</a>, <a href="../GeneralSkills/Documenting/PROGRESS.md">Documenting</a> etc.)
(ref. = ***refer to the table***)

## Creation of an Oracle Cloud Server
This project displays the procedure i used to create a working server using <a href="https://cloud.oracle.com/">Oracle Cloud</a>; From setting up the server image and cloud instance; to SSH'ing into the server and reading the directories.

To begin with, I logged into my Oracle Cloud dashboard and started making a Compute Instace. 
For the image shape, I initially wanted to use an imported fedora image but was limited to the oracle free plan, which doesn't let you import your own images into a bucket etc, so i had to use the *"Oracle Linux 9"* Operating System with a Virtual machine build using: 
- 1 core OCPU
- 6GB Memory 
- 1Gbps network bandwith.

(ref. = ***Oracle Image Shape***)

I configured a Virtual Cloud Network (VCN) with the Ipv4 CIDR Block set to `10.0.0.0/16` named *"linux-vcn"*. 
(ref. ***Oracle VCN***)

I also created a Virtual Network Interface Card (VNIC) in a public-subnet  so my computer could communicate with the instance over the VCN.
(ref. ***Oracle VNIC, Subnet***)

After the server's image/VCN and VNIC were configured, I created the instance at `145.241.211.70` with the default Oracle username *"opc"*. The Boot volume was handled automatically with an aloccated size of 47GBs which is more than enough for the **"Company"** in the future.

I downloaded the given private SSH key locally and went into its Windows Security Permissions and saw that:
- All users could modify the key
- Administrators and SYSTEM had *Full Control*

***This means any compromised user could alter and copy the key.***
(ref. ***SSH Key Unsafe Permissions***)

To counter this I set my account as the only prinicpal with full control and following the "Principle of Lowest Privilage", I disabled inheritance so there were no longer any permisions that could expose the key. 

***Read/Write permissions is all that is needed for SSH usage***
(ref. ***SSH Key Safe Permissions***)

With all the Server components and SSH key properties configured, I opened Windows Terminal (a modern Command Prompt) and ran the SSH command 
`ssh -i private-key/file/location opc@145.241.211.70`
The terminal then returned the SHA256 fingerprint and verified if i wanted to connect.
(ref. ***SSH Connection Established***)

After connecting i `cd` into the root directory and `ls` to display the files/directories which outputted the factory default linux system files/directories. This verified that the server had been created and initialized correctly.
(ref. ***Server Directories***)
<table>

  <tr>
    <th> Oracle Image Shape
    <th> Oracle VCN
    <th> Oracle VNIC
    <th> Subnet
    <th> Oracle Instance Info
  </tr>

  <tr>
    <td><a href="imgs/OracleImage.png"><img src="imgs/OracleImage.png" alt="Oracle Image" width="100"></a></td>
    <td><a href="imgs/OracleVNIC.png"><img src="imgs/OracleVNIC.png" alt="Oracle VNIC" width="100"></a></td>
    <td><a href="imgs/OracleVCN.png"><img src="imgs/OracleVCN.png" alt="Oracle VCN" width="100"></a></td>
    <td><a href="imgs/subnet.png"><img src="imgs/subnet.png" alt="Subnet" width="100"></a></td>
    <td><a href="imgs/OracleInstanceInfo.png"><img src="imgs/OracleInstanceInfo.png" alt="Oracle Instance Info" width="100"></a></td>
  </tr>

  <tr>
    <th> SSH Key Unsafe Permissions
    <th> SSH Key Safe Permissions
    <th> SSH Connection Established
    <th> Server Directories
  </tr>

  <tr>
    <td><a href="imgs/SSHkeyPreSecure.png"><img src="imgs/SSHkeyPreSecure.png" alt="SSHkey Unsafe.png" width="100"></a></td>
    <td><a href="imgs/SSHkeySecure.png"><img src="imgs/SSHkeySecure.png" alt="SSHkey Secure.png" width="100"></a></td>
    <td><a href="imgs/SSHEstablished.png"><img src="imgs/SSHEstablished.png" alt="SSH Established.png" width="100"></a></td>
    <td><a href="imgs/ServerDirectories.png"><img src="imgs/ServerDirectories.png" alt="Server Directories.png" width="100"></a></td>
  </tr>
</table>
