
# Bash Scripting
This document will be focused on scripts and solutions I create using Bash: a unix command language, which can automate terminal tasks and perform equations/instructions that make activities more efficient.
(ref. = ***refer to the table***)

## Basic text/file output script
As an introduction to bash scripting, I wanted to create a script 5 main goals:
- Print to the terminal
- Create a file
- Write data into a file
- Print the content in a "Human" way.

With these goals in mind, I entered a Fedora VM using <a href="https://distrosea.com/">DistroSea</a> and ran `nano test.sh` to begin writing the script.


`echo` statements were used to print strings in the terminal and into a text file *(Lines 1-4)*.
The text file `"scriptCreatedMe.txt"` was created using `touch` on *Line 2* and contained no data until *Line 3* wrote a string into it.
(ref. = ***Basic Script Code***)

I wanted the final two commands to print the string and the contents of the file on the same line by using a pipe (`|`), but piping did not work, so I resorted to using separate commands.
Next time, I am going to learn Bash variables and proper concatenation.

After finishing the script, I ran it using `bash test.sh`; everything displayed correctly, and it created only one text file with the correct content.
(ref. ***Basic Script Output***)
<table>

  <tr>
    <th> Basic Script Code
    <th> Basic Script Output
  </tr>

  <tr>
    <td><a href="imgs/scriptCode.png"><img src="imgs/scriptCode.png" alt="Basic Script Code" width="100"></a></td>
    <td><a href="imgs/scriptResult.png"><img src="imgs/scriptResult.png" alt="Basic Script Output" width="100"></a></td>

  </tr>

</table>