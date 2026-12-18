
# Bash Scripting
This document will be focused on scripts and solutions I create using Bash: a unix command language, which can automate terminal tasks and perform equations/instructions that make activities more efficient.
(ref. = ***refer to the table***)

## Basic text/file output script
As an introduction to bash scripting, I wanted to create a script 5 main goals:
- Print to the terminal
- Create a file
- Write data into a file
- Print the content in a "Human" way.

With these goals in mind, I entered a Fedora VM using DistroSea and ran `nano test.sh` to begin writing the script.


Echo statements were used to print strings into the terminal and into a txt file *(Lines 1-4)*. 
The txt file `"scriptCreatedMe.txt"` was created using `touch` on *Line 2* and contained no data until *Line 3* wrote a string into it.
(ref. = ***Basic Script Code***)

I wanted to have the final 2 commands print the string and contents of the file on the same line by piping it `|`, but piping it would not work so i resorted to using seperate commands. 
Next time i am going to learn bash variables and proper concatinating.

After finishing the script, i ran it using `bash test.sh` and everything outputted perfectly and it only made 1 text file witht he correct content.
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