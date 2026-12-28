# Networking

This document showcases the networking challenges I have encounteredthe projects I have completed, ranging from protocol analysis (HTTPS, TCP, etc.) to network infrastructure design and service hosting.
(ref. = ***refer to the table***)

## Terraria Server Port Forwarding

At first i was trivial about including this project into this document, however I think that the procedure of hosting a server on my local computer via port forwarding and configuring the router/firewall rules is worth showcasing.

By the end of this project i will have a safe, dedicated server hosted from my computer by fowarding incoming network requests to port 7777 on my local PC.

First I had to create a port-fowarding rule in my routers advanced settings, I configured the rule to follow these parameters:

- **Rule Name**: "Terraria" 
- **Device to send traffic to**: (MY-DESKTOP-IPADDR)
- **External/Internal ports**: 7777/7777
- **Protocol:** TCP

(ref. = ***Port Rule***)

After creating the port rule on my router, I had to create a new "Inbound Rule" on my firewall to stop it from blocking/interfereing with the traffic that my router directs to MY-IP:7777.
I set the inbound rule up with Windows "Inbound Rule Wizard" using this config:

- **TCP or UDP?**: TCP
- **Specific Local Port:** 7777
- **Type Of Rule**: Port

(ref. = ***Inbound Protocol/Port, Inbound Rule Type***)

<table>

  <tr>
    <th> Port Rule
    <th> Inbound Rule Type
    <th> Inbound Protocol/Port
    <th> Terraria Server Established
  </tr>

  <tr>
    <td>
      <a href="imgs/portRULE.png"><img src="imgs/portRULE.png" alt="portRULE" width="100"></a>
    </td>
    <td>
      <a href="imgs/firewallPROTOCOL.png"><img src="imgs/firewallPROTOCOL.png" alt="firewallPROTOCOL" width="100"></a>
    </td>
    <td>
      <a href="imgs/firewallTYPE.png"><img src="imgs/firewallTYPE.png" alt="firewallTYPE" width="100"></a>
    </td>
    <td>
      <a href="imgs/terrariaSERVER.png"><img src="imgs/terrariaSERVER.png" alt="terrariaSERVER" width="100"></a>
    </td>
  </tr>
  </tr>

</table>