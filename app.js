#!/usr/bin/env node

const [, , username] = process.argv

// No username was inserted, exit early
if(!username){
    console.log("Error: No username provided. \nUsage: github-activity <username>");
    process.exit(1);
};

// Maps GitHub event types to formatter functions
const events = {
    'WatchEvent':(event) =>{
        return `- Started Watching ${event.repo.name}`
    },
    'PushEvent':(event) =>{
        return `- Pushed commits to ${event.repo.name}`
    } ,
    'CreateEvent':(event) =>{
        return `- Created ${event.repo.name}`
    },
    'DeleteEvent':(event) =>{
        return `- Deleted ${event.repo.name}`
    },
    'ForkEvent':(event) =>{
        return `- Forked ${event.repo.name}`
    } ,
    'GollumEvent':(event) =>{
        return `- Created ${event.repo.name}`
    } ,
    'IssueCommentEvent':(event) =>{
        return `- Commented on an Issue in ${event.repo.name}`
    } ,
    'IssuesEvent':(event) =>{
        return `- Worked on an Issue in ${event.repo.name}`
    },
    'MemberEvent':(event) =>{
        return `- Joined ${event.repo.name}`
    } ,
    'PublicEvent':(event) =>{
        return `- Transformed ${event.repo.name} to a Public repository`
    } ,
    'PullRequestEvent':(event) =>{
        return `- Worked on an Event in ${event.repo.name}`
    } ,
    'PullRequestReviewEvent': (event) =>{
        return `- Reviewed an Event in ${event.repo.name}`
    },
    'PullRequestReviewCommentEvent': (event) =>{
        return `- Commented on a Pull Request in ${event.repo.name}`
    },
    'ReleaseEvent': (event) =>{
        return `- Released ${event.repo.name}`
    },
    
};
// Find the difference between time of Event and current time. 
const timeFunction = (time) => {
    const eventTime = new Date(time);
    const now = new Date();

    const seconds = Math.floor((now - eventTime) / 1000);
    if(seconds < 60){
        return `${seconds} seconds ago`;
    };

    const minutes = Math.floor(seconds / 60);
    if(minutes < 60){
        return `${minutes} minutes ago`;
    };

    const hours = Math.floor(minutes / 60);
    if(hours < 24){
        return `${hours} hours ago`;
    };

    const days = Math.floor(hours / 24);
    return `${days} days ago`;
};

// Data Fetching
const fetchData = async (username) => {
    

    // Check if the username exists
    const usernameUrl = `https://api.github.com/users/${username}`;
    const usernameResponse = await fetch(usernameUrl);
    if(usernameResponse.status === 404){
        console.log("Error: The username you entered does not exist.");
        return;
    };

    // Get the Authorization Header for increased limits. 
    const headers = {};
    if(process.env.GITHUB_TOKEN){
        headers['Authorization'] = `Bearer ${process.env.GITHUB_TOKEN}`;
    };

    // Get the events associated with the user
    const url = `https://api.github.com/users/${username}/events`;
    const response = await fetch(url, { headers });
    const data = await response.json();

    // Error Handling if Rate Limit is Exceeded. 
    if(response.status === 403){
        console.log("Rate Limit Exceeded!");
        return;
    };
    
    // Error Handling if the user doesn't have recent activities
    if(data.length === 0){
        console.log("No recent activities.");
        return;
    };
    
    data.forEach(event => {
        if(event.type in events){
            const string = events[event.type](event);       // Output String
            const time = timeFunction(event.created_at);    // Time Difference

            console.log(string, `(${time})`);               // Logging the Events
            return;
        }else{
            // Incase an Event isnt registered in the Event Dictionary
            console.log(`- Performed ${event.type} on ${event.repo.name}`);
        };
    });
};

fetchData(username);