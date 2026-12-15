# Configuration still required

1. Confirm the official DMC contact email.
2. Provide verified purchase URLs for each Tome on Amazon KDP and other selected stores.
3. Provide the deployed URL of the reproducible editorial engine.
4. Decide on a compatible backend/authentication host for registration, sign-in and protected application access. Static GitHub Pages cannot execute PHP or protect private application routes.
5. Confirm whether the existing SVG logo is the approved official DMC logo.
6. Complete and review translations; current language selector does not guarantee complete automatic translation.


## Additional modules included in this package

- Music hub: separate presentation of Digital Music Come and Black-White, with links to Spotify, Apple Music, Deezer and YouTube Music. Add verified artist, album and track URLs when available.
- Global Partners & Business Network: links to OpenAI, Anthropic/Claude, Sony, Amazon KDP, Kindle, Alibaba and music services. These are ecosystem links, not claims of official partnership.
- DMC Video Studio: public information hub for movies, music videos and workshops, with links to YouTube, Instagram, TikTok and LinkedIn.
- Movies: expanded project overview for Stars' s War mystic.

## Important implementation boundaries

This package remains a static front end. It does not yet provide server-side member registration/sign-in, protected member content, video upload/storage, or automated publishing to social/video platforms. Those require a backend, database, secure authentication, storage, platform API credentials and OAuth approvals. Netflix is not an open self-service creator upload destination. Do not collect passwords through static HTML forms.

The Spotify and other streaming links currently lead to the platforms' general destinations, not to artist profiles or music catalogues. Replace them with verified catalogue URLs when those exist. Third-party names and links do not imply endorsement or partnership.
