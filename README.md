# B3 Production

Below is a brief description of the assignment B3, discussing its architecture, the packages used, as well as how to use it.

## Packages

The installation guides used for earlier assignments were followed to set up the project. Packages that were not included in said setup are **cors**, **dotenv**, and **ws**. These were used to establish websocket connections appropriately, their use seen in *index.mjs* - the script used to start the server and establish the connection to the GitLab WebHooks. **Dotenv** was used for constant environment variables defined in the *.env* file.<br>

It should be possible to install the necessary packages simply by running **npm install** or **npm install --force**, as the package names are already defined in *package.json*. If that fails, they will have to be installed manually based on the packages listed in the file.

## The Ubuntu Server

The setup of the ubuntu server involved the installation & configuration of Nginx as well as the process manager PM2. Instructions defined in <a href="https://coursepress.lnu.se/courses/web-programming/virtual-host-with-node-server/L09_production-server">the linked tutorial's steps</a> were followed to set up the server, including the configuration of custom routes of the Node & Express server.

### Useful server-side commands

Generally, the status of all running processes/applications on the servr can be checked via the following command:

- sudo systemctl status | restart (process-name)

## The Client

The Client program is stored in the *client/* directory. It is split into three distinct .js, .css, as well as .html files. The javascript **client.js** file is responsible for fetching issue-related data from the server script running on the Ubuntu server. The JS file also features some additional simple functions for parsing received data, specifically the dates found in issue and issue comment objects, **parseDate()**. The format the function is expecting is the one the GitLab API responds with in created_at/updated_at key attribute values.

### Layout & styling

While CSS was used extensively to customise the look of the client page, it is still relatively simplistic. It also features a dedicated "refresh page" button, updating the list of issues rather than forcing the user to reload the entire page.

### How do I run the client app?

The Client app was run locally on the development machine, MacBook M1 Pro. It was started with the <a href="https://marketplace.visualstudio.com/items/?itemName=ritwickdey.LiveServer">VSCode Live Server extension</a>. It can be started by right-clicking on the HTML page, once installed, and selecting the option **open with live server** (in the VSCode editor). Opening the page from the file system will result in cross-origin blocking errors which may be prevented by disabling cross-origin security, though that is not recommended. 
<br>
The following command, or a variation of it depending on your file system structure as well as the browser used, may be able to disable cross-origin security, but it is strongly recommended to use the Live Server extension, described above, instead:

- safari.app --disable-web-security --user-data-dir="Users/user/wherever"

## The Node Server

**Index.mjs** is the file responsible for starting & running the node server. It uses the packages defined in **package.json** as well as the environmental variables defined in **.env**. To start the server, the command 
**npm run start**
should be run on the Ubuntu server, once CD'd into the *b3-production* directory. Nginx will then run the server on the route <a href="https://cscloud9-89.lnu.se/express">https://cscloud9-89.lnu.se/express</a>. The path <a href="https://cscloud9-89.lnu.se/express/issues">/express/issues</a> will prompt the server script to respond with the GitLab WebHooks' issue data, outputting it in the terminal as well as sending it as the request response. The path <a href="https://cscloud9-89.lnu.se/express/issues/1/comments">/express/issues/:iid/comments</a> will respond with an object listing all comments & activities under an issue. <br>

Since listing all comments & activities under an issue is not as straightforward as receiving a single response from the server and requires additional fetch requests, it can be argued it is an additional feature. Nevertheless, it was still relatively easy to implement.
