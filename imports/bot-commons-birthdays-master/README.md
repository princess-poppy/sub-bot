
## Personal Project

This project is unlikely to plug into another bot without setup so it's for me only.

You can use it as a reference though for your own code. 

## Adding it
add to `dependencies` in packages.json
```
    "bot-commons-birthdays": "https://gitlab.com/bot-commons/bot-commons-birthdays.git",
```

then `yarn install`


Add the import to botCommons.json
```
{
  "imports": [
    "bot-commons-birthdays"
  ]
}
```

Update .env and .env.dist
```
BIRTHDAY_CHANNEL_ID=''
```
