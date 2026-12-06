# Debugging and Troubleshooting (dbg/tbsg) Showcase

In this document, I will share tasks/solutions that i made which were primarily to practice dbg/tbsg; or parts from other projects which i thought were worth to showcase individually. (ref. = ***refer to the table***)





## mcelog.service


The environment for this project was a fedora KDE VM using <a href="https://distrosea.com/">DistroSea</a> from a college macbook.

I created a Project plan from the terminal using nano with the goals of: 
(ref. ***Project Plan***)
- Finding a **failed** service
- Diagnosing the issue
- Researching the issue
- Interacting with the issue using commands


I began by listing all services using `systemctl` then i scrolled through until i found a failed service called: **mcelog.service**. (ref. ***Service List***) 

I wanted to check the properties/details of the service before looking at the logs by running `systemctl show mcelog.service` which gave me insight on the "loaded" status but active Freezerstate meaning the service did try to run but it got froze/cancelled post start. (ref. ***mcelog.service details***)

To inspect the service logs i ran `journalctl -u mcelog.service`, it became evident that mcelog.service did start but got instantly cancelled due to a "AMD Processor family 25: mcelof does not support this processor" error (ref. ***mce.service logs***)

<table>

  <tr> 
    <th> VM Setup
    <th> Project Plan
  </tr>

  <tr>
    <td><img src="imgs/distroSea_fedora.png" alt="Distrosea Fedora VM" width="100"></td>
    <td><img id="plan" src="imgs/project_planNANO.png" alt="Project plan" width="100"></td>

  </tr>

  <tr> 
    <th> Service List
    <th> mcelog.service details
    <th> mcelog.service logs 
  </tr>

  <tr> 
    <td><img src="imgs/service_list1.png" alt="System service list" width="100"></td>
    <td><img src="imgs/mcelog_details.png" alt="Service Details" width="100"></td>
    <td><img src="imgs/mcelog_journal.png" alt="Service logs" width="100"></td>

  </tr>

 <tr> 
    <th> Restart attempt
    <th> Log Command List
    <th> Troubleshooting Research
  </tr>

  <tr>
    <td><img src="imgs/mcelog_restarts.png" alt="Restart Service" width="100"></td>
    <td><img src="imgs/mcelog_flagDualcommand.png" alt="Command list/pipeline "width="100"></td>
    <td><img src="imgs/mcelog_research.png" alt="Bug Research" width="100"></td>
    

  </tr>
  

</table>





## Next Project
