# Company: APERTURE SYSTEMS

The "Company" I have created is called APERATURE SYSTEMS and will be used to simulate an industry-standard, buisness infrastructure.
I will be using a cloud server hosted on Oracle for the environment so i can test common procedures, create issues to fix and practice all tools at my disposal.
(ref. = ***refer to the table***)

## Infrastructure

**Name**: ***"APERTURE SYSTEMS"***

**Employee Count**: 15 (Linux Accounts)

**Departments**: 4 (IT, HR, Finance, Development)

**Storage Method**: Shared storage (Department files)

**Security**: Seperate access control (Permissions, sudo)

For example, each employee will have a:

| Username | Department | Access Level |
| --- | --- | --- |
| `j.smith` | HR | Medium |
| `b.clarke` | IT | High |
| `f.roe` | Finance | Low |

This layout can be transferred into the infrastructure via users with groups that have different permissions on different pieces of data.

***Each employee will have a separate, independant home directory, such as `/home/j.smith`, `/home/b.clarke`, or `/home/f.roe`. Department files will be inside shared directories with permissions controlled by department groups.***

## Simulated Tickets

Using this company i will carry out tickets that a system admininistrator would. The tickets would be about creating employee data/accounts, configuring services, debugging issues and securing the server.
For example:

| Ticket | Task | Skills |
| --- | --- | --- |
| IT-001 | Create five new employee accounts | Users |
| IT-002 | Give HR access to its department folder | Groups/permissions |
| IT-003 | Remove an employee who left | Account management |
| IT-004 | Investigate why Nginx stopped | systemd/journalctl |
| IT-005 | Configure automatic backups | Cron/scripts |
| IT-006 | Investigate unusually high disk usage | Storage |
| IT-007 | Restrict SSH access | Security |
| IT-008 | Restore accidentally deleted files | Backups |
