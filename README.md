<p align="center"><img src="assets/icon.png" width="96" alt="Chatify icon" /></p>

<h1 align="center">Chatify</h1>
<p align="center"><b>Real-time one-on-one and group chat on Firebase.</b><br>
A Flutter app for Android and iOS.</p>

<p align="center">
  <a href="https://qalvinahmad.github.io/chatify/"><b>Website</b></a> ·
  <a href="#features">Features</a> ·
  <a href="#screenshots">Screenshots</a> ·
  <a href="#tech-stack">Tech stack</a> ·
  <a href="#security">Security</a> ·
  <a href="#source-code">Source code</a>
</p>

<p align="center"><img src="assets/promo/promo.gif" width="720" alt="Chatify promo"></p>

> This is the public showcase for the project. The source code is in a private repository.

## About

Chatify is a messaging app. You sign up with email and password, find people by their email address, and chat with them one-on-one or in groups. Messages and photos arrive in real time, and the chat list shows each conversation's last message and when it was sent. When the app is in the background, a push notification tells you about a new message.

Notifications are sent by the server, never by the app. The app holds no server key, and the database and file storage are protected by access rules that are covered by automated tests.

## Features

- **Accounts.** Sign up and log in with email and password. Errors are shown in plain words, for example a wrong password or an email that is already used. Your status shows as Online or Offline to the people you chat with.
- **Delete account (coming in the next release).** Remove your account from the menu on the home screen after entering your password. Your profile, one-on-one chats, group messages and photos are deleted with it.
- **Find people.** Search for a user by email address. The app tells you when nobody has that address, or when it is your own.
- **One-on-one chat.** Text and photo messages that update live. The chat list is sorted by the latest message and shows its time: the hour today, "Yesterday", the weekday, or the date.
- **Group chat.**
  - Create a group, name it, and add members.
  - Each message shows who sent it.
  - When a group is created, a small note in the conversation says who created it.
- **Group info.** See the members, add more, or leave the group. When the admin leaves, another member becomes admin.
- **Games (coming in the next release).** Browse released games and developers' portfolios, then message the developer with feedback, a feature request, a bug report, a question or an offer to work together. Anyone can create a portfolio and add their own games.
- **Photos.** Send images up to 10 MB in one-on-one and group chats.
- **Push notifications.** A new message in a chat or a group sends a notification to the other members' devices. Device tokens that no longer work are removed automatically.

## Previews

| | |
|---|---|
| ![](assets/previews/preview-1.png) | ![](assets/previews/preview-2.png) |
| ![](assets/previews/preview-3.png) | ![](assets/previews/preview-4.png) |
| ![](assets/previews/preview-5.png) | ![](assets/previews/preview-6.png) |

## Screenshots

These were taken from the app running against local Firebase emulators with demo accounts and demo messages, at phone size (390 × 844).

| Splash | Welcome | Login error |
|---|---|---|
| ![](assets/screenshots/splash.png) | ![](assets/screenshots/welcome.png) | ![](assets/screenshots/login-error.png) |
| **Sign up** | **Chats** | **Search by email** |
| ![](assets/screenshots/signup.png) | ![](assets/screenshots/chats.png) | ![](assets/screenshots/search.png) |
| **Chat** | **Message sent** | **Groups** |
| ![](assets/screenshots/chat.png) | ![](assets/screenshots/chat-sent.png) | ![](assets/screenshots/groups.png) |
| **Group chat** | **Group message sent** | **Group info** |
| ![](assets/screenshots/group.png) | ![](assets/screenshots/group-sent.png) | ![](assets/screenshots/group-info.png) |

The Games tab, coming in the next release:

| Released games | Portfolio | Topics | Chat with the developer |
|---|---|---|---|
| ![](assets/screenshots/games.png) | ![](assets/screenshots/portfolio.png) | ![](assets/screenshots/game-topics.png) | ![](assets/screenshots/game-chat.png) |

## Tech stack

| Part | Technology |
|---|---|
| App | Flutter, Dart 3, Material 3 |
| Sign-in | Firebase Authentication (email and password) |
| Data | Cloud Firestore, real-time listeners |
| Files | Firebase Storage for chat photos |
| Notifications | Firebase Cloud Messaging, sent by Cloud Functions (Node.js 24) when a message is created |
| Platforms | Android, iOS |
| Quality | Static analysis clean; widget tests; automated tests for the database access rules; local development on the Firebase emulators |

## Security

- **No secrets in the app.** Earlier versions sent notifications from the device with a bundled server key. That key was removed: notifications are now sent by server functions, which run with their own permissions.
- **Database rules.**
  - Anyone signed in can look up a profile, but only you can change yours.
  - Your device tokens are private to you.
  - A one-on-one chat can be read and written only by its two members, and a message must be sent under your own account.
  - A group, and its messages, can be read only by its members.
- **Storage rules.** Chat photos can be uploaded and viewed only by members of that chat or group, and only images up to 10 MB are accepted.
- **Tests.** The rules are checked by automated tests that try both allowed and denied access against the emulators.

## Documentation

- [Documentation](docs/README.md): features, platforms and how to try it
- [Changelog](CHANGELOG.md): what changed and when

## Source code

The code is kept in a private repository. This screenshot shows it on GitHub.

<p align="center"><img src="assets/source/private-repo.png" width="820" alt="Private Chatify repository on GitHub"></p>

## Author

**Alvin Ahmad** · [github.com/qalvinahmad](https://github.com/qalvinahmad)

### Credits

- The welcome illustration is a third-party stock illustration.
- The Josefin Sans font is used under the SIL Open Font License.
