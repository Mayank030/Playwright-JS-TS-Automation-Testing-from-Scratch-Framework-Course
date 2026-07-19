// Section 17: Project Configurations, & Config options for robust Framework design


// 91. Fix with AI Button - Let LLM Models handle why your tests are failing.

/* When your test is failed, in the playwright html file, a copy prompt button is shown.
Copy the prompt which have the failure message, UI information, semantics etc and give it to the AI for solutionn.
*/


// 92. Various options in use property & setting up Project configurations

/*
a) We can create multiple playwright config files and define different properties in each and at runtime
we can call the required config file
Command: npx playwright test section17.spec.js --config playwright.configsec17

b) But it is not convinient to create multiple config files or every change
We can parameterize in the same file. Using "projects" array.
Give a name to the project and give settings under use
Example:
  projects: [
    {
      name: 'chromium execution',
      use: {},
    },
    {
      name: 'safari execution',
      use: {},
    }

Command: npx playwright test section17.spec.js --config playwright.configsec17 --project=safari execution
*/


// 93. View port Property on emulating browser to mobile devices with playwright

/*
a) Under use, we can mention "viewport" which means the dimensions of the browser
b) We can also specify devices to which the test should run. The dimension of browser would be adjusted as per the device.
c) We cannot mention devices and viewport together, as there would be conflict.
Example:
viewport: {width:768, height:1024}
...devices['Desktop Chrome'] 
d) Handling SSL certification: 
This means the websites which are not secure or http and not https 
ignoreHTTPSErrors: true
e) Also to handle the permission dialogues such as microphone or location
*/


// 94. Screenshots, Videos, Traces & SSL certification options setting in Config file

/*
We can capture Video similar to screenshot 
video: 'retain-on-failure'
*/