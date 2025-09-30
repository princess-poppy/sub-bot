A thin wrapper on discordjs-reaction-role to connect up reaction roles on my bot-commons systems as quickly and easily as possible.

Hook up by adding to the package.json and config.json, then add 

```javascript

import {registerReactRole} from 'bot-commons-react-role/src/utils/reactionRole.mjs';

// Register the reaction role
await registerReactRole(bot);

```

to the main bot.mjs after registering all commands, events, etc.


## Permissions Needed
* View Channels - read messages / listen to interactions
* Manage Roles - creates new roles, assigns roles to people
* Send Messages - reply to commands
* Add Reactions - adds reaction to the message for the react-role functionality
* Manage Messages - remove reactions from messages (if you need to take a reaction role off)
* Read Message history - fetch messages for reactions


* Use External Emojis? You can try. It probably won't work.
