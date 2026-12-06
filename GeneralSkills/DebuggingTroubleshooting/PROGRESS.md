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


I started by listing all services via `systemctl`, then i scrolled through until i found a failed service called: **mcelog.service**. (ref. ***Service List***) 

I wanted to check the properties/details of the service so i ran `systemctl show mcelog.service`, which gave me insight on how "loaded = true" but the "Freezerstate" was also active meaning the service did try to run; but it got froze/cancelled after starting. (ref. ***mcelog.service details***)

To inspect the service logs i ran `journalctl -u mcelog.service`, it became evident that mcelog.service did start but got instantly cancelled due to a 
*"AMD Processor family 25: mcelog does not support this processor"*
 error (ref. ***mce.service logs***)

After reading the logs, i did a daemon restart on the process to see if anything else would be logged but it just logged the same error. (ref. ***Restart Attempt***)

I wanted to interact with the service status/properties so i made a command list running:

`systemctl is-failed mcelog.service >> FailChecks.txt | systemctl is-active mcelog.service >> FailChecks.txt`

This just returned if mcelog.service was currently failed and if it was currently active; then saved those values into a new FailChecks.txt file.
Looking back now i shouldve treated those commands like a list instead of a pipeline (`;` instead of `|`), because a pipeline was not needed due to the second command not using the first commands output. (ref. ***Log Command List***)

Concluding this task, i researched why mcelog.service was interacting with the CPU like this and the answer was that mcelog.service does not run on "modern AMD CPU's due to them not supporting their machine check architecture. 
I found this very interesting due to the reason of the error was that i was running the VM from a macbook in college, which had a AMD CPU. (ref. ***Troubleshooting Research***)


<table>

  <tr> 
    <th> VM Setup
    <th> Project Plan
  </tr>

  <tr>
    <td><a href="imgs/distroSea_fedora.png"><img src="imgs/distroSea_fedora.png" alt="Distrosea Fedora VM" width="100"></a></td>
    <td><a href="imgs/project_planNANO.png"><img id="plan" src="imgs/project_planNANO.png" alt="Project plan" width="100"></a></td>

  </tr>

  <tr> 
    <th> Service List
    <th> mcelog.service details
    <th> mcelog.service logs 
  </tr>

  <tr> 
    <td><a href="imgs/service_list1.png"><img src="imgs/service_list1.png" alt="System service list" width="100"></a></td>
    <td><a href="imgs/mcelog_details.png"><img src="imgs/mcelog_details.png" alt="Service Details" width="100"></a></td>
    <td><a href="imgs/mcelog_journal.png"><img src="imgs/mcelog_journal.png" alt="Service logs" width="100"></a></td>

  </tr>

 <tr> 
    <th> Restart attempt
    <th> Log Command List
    <th> Troubleshooting Research
  </tr>

  <tr>
    <td><a href="imgs/mcelog_restarts.png"><img src="imgs/mcelog_restarts.png" alt="Restart Service" width="100"></a></td>
    <td><a href="imgs/mcelog_flagDualcommand.png"><img src="imgs/mcelog_flagDualcommand.png" alt="Command list/pipeline "width="100"></a></td>
    <td><a href="imgs/mcelog_research.png"><img src="imgs/mcelog_research.png" alt="Bug Research" width="100"></a></td>
    

  </tr>
  

</table>





## Next Project
