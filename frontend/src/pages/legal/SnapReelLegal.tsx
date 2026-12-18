import React from 'react';
import { Link } from 'react-router-dom';
import LegalLayout from './LegalLayout';

const UPDATED = 'December 18, 2026';

export const SnapReelPrivacyPolicy: React.FC = () => (
  <LegalLayout title="SnapReel Privacy Policy" lastUpdated={UPDATED}>
    <section>
      <p>SnapReel is a short-video and drama app by Creative Stack Agency. You can watch dramas and reels from official broadcaster/studio channels (played inside the app from those channels; SnapReel does not host copies of them), and you can create an account, upload your own photos and videos, follow creators, like, comment and message other users.</p>
    </section>
    <section>
      <h2>Data we collect</h2>
      <ul>
        <li>Account data: name, username, email address, profile/cover photo, bio and website you choose to add. Sign-in is by email/password or Google.</li>
        <li>Your content: photos/videos you upload, captions, comments, likes, follows, blocks, reports and messages you send.</li>
        <li>App activity on this device: favorites, watch history, saved videos and settings.</li>
        <li>Camera and microphone are used only when you record in the app. Photos/videos are accessed only when you pick them from your gallery.</li>
      </ul>
    </section>
    <section>
      <h2>Where data is stored</h2>
      <p>Account data, your uploads, comments, likes, follows, blocks, reports, notifications and messages are stored on our backend provider (Supabase) so other users can see your public posts and interact with you. Favorites, history, drafts and settings are stored on your device. Data is encrypted in transit (HTTPS).</p>
    </section>
    <section>
      <h2>What is public</h2>
      <p>Your display name, username, profile photo, bio, public posts, comments, likes and follower/following lists are visible to other SnapReel users. Messages are visible only to the people in that conversation. Your email address and password are never shown to other users; passwords are stored hashed by our auth provider.</p>
    </section>
    <section>
      <h2>Third parties</h2>
      <ul>
        <li>Supabase: account, database and media storage.</li>
        <li>Google: optional Google sign-in and the embedded official-channel video player. When you play an official-channel video it streams from that channel, and the video provider may collect playback information under its own privacy policy.</li>
      </ul>
      <p>We do not sell your personal data.</p>
    </section>
    <section>
      <h2>Safety and moderation</h2>
      <p>Reports you send are reviewed by our team. Content that breaks the <Link to="/snapreel/community-guidelines">Community Guidelines</Link> can be removed and accounts can be suspended. You can block any user or channel; blocked content is hidden from you.</p>
    </section>
    <section>
      <h2>Your choices and deletion</h2>
      <p>You can edit your profile, change your password, block users, and delete your posts at any time. You can delete your whole account inside the app (Settings &gt; Delete account): this permanently removes your profile, posts, comments, likes, follows and messages from our server and clears SnapReel data on this phone. If you cannot open the app, request deletion on our <Link to="/snapreel/account-deletion">account deletion page</Link>. Uninstalling the app removes on-device data.</p>
    </section>
    <section>
      <h2>Children</h2>
      <p>SnapReel is not directed at children under 13. If you believe a child has created an account, contact us so we can remove it.</p>
    </section>
    <section>
      <h2>Changes</h2>
      <p>If this policy changes, the updated version will be shown inside the app and at this web address.</p>
    </section>
    <section>
      <h2>Contact</h2>
      <p>For privacy questions or data requests, contact Creative Stack Agency at <a href="mailto:creativestackagency513@gmail.com">creativestackagency513@gmail.com</a> or through <a href="https://www.creativestackagency.dev">www.creativestackagency.dev</a>.</p>
    </section>
  </LegalLayout>
);

export const SnapReelTerms: React.FC = () => (
  <LegalLayout title="SnapReel Terms & Conditions" lastUpdated={UPDATED}>
    <ol>
      <li><strong>The service.</strong> SnapReel lets you watch dramas, episodes and reels from official channels inside the app, and create, upload and share your own photos and videos, follow creators, comment and message. Content availability can vary by country and can change when a channel removes or restricts a video.</li>
      <li><strong>Your account.</strong> You must be at least 13 years old. Keep your password safe; you are responsible for activity on your account. Do not create accounts to evade a suspension or block.</li>
      <li><strong>Your content.</strong> You keep ownership of content you upload. By uploading, you give SnapReel permission to store, display and distribute it inside SnapReel so other users can watch and interact with it. Only upload content you made or have the right to share.</li>
      <li><strong>Official-channel content.</strong> All official-channel videos, posters and channel names belong to their owners. SnapReel does not claim ownership and does not provide pirated copies or file downloads of them; the save button keeps an in-app Watch Later list.</li>
      <li><strong>Community rules.</strong> Follow the <Link to="/snapreel/community-guidelines">Community Guidelines</Link>. Harassment, hate speech, sexual content involving minors, violence promotion, scams, spam and copyright infringement are prohibited. We may remove content, limit features, or suspend/delete accounts that break the rules, with or without notice.</li>
      <li><strong>Reporting and blocking.</strong> You can report posts, comments and profiles from the 3-dot menu, and block users or channels. Reports are reviewed by our moderation team.</li>
      <li><strong>Coins, VIP and earning.</strong> Coins, VIP and creator earning are demo/preview features in this version: nothing can be bought, spent or earned yet, and no earning is promised. If purchases launch, they will use Google Play Billing and separate terms will apply.</li>
      <li><strong>Availability.</strong> SnapReel is provided &quot;as is&quot;. Videos may buffer, become unavailable, or be removed by their owners without notice.</li>
      <li><strong>Account deletion.</strong> You can delete your account anytime in Settings &gt; Delete account. Deletion is permanent. See the <Link to="/snapreel/account-deletion">account deletion page</Link>.</li>
      <li><strong>Changes and contact.</strong> Updated terms will be shown inside the app. Continuing to use SnapReel after an update means you accept the updated terms. Contact: Creative Stack Agency, <a href="https://www.creativestackagency.dev">www.creativestackagency.dev</a>.</li>
    </ol>
  </LegalLayout>
);

export const SnapReelCommunityGuidelines: React.FC = () => (
  <LegalLayout title="SnapReel Community Guidelines" lastUpdated={UPDATED}>
    <section>
      <p>SnapReel is for original creativity and respectful entertainment. These rules apply to videos, photos, captions, comments, messages, usernames and profile photos.</p>
    </section>
    <section>
      <h2>Not allowed</h2>
      <ul>
        <li>Sexual content involving minors, or any child exploitation. This is reported to the authorities.</li>
        <li>Harassment, bullying, threats, or encouraging self-harm.</li>
        <li>Hate speech or dehumanising content about protected characteristics.</li>
        <li>Graphic violence, or praising violent extremism.</li>
        <li>Scams, fraud, impersonation, spam, or fake engagement.</li>
        <li>Copyright infringement: uploading other people&apos;s videos, music or images without the right to share them.</li>
        <li>Dangerous acts presented as safe to copy, and illegal goods or services.</li>
        <li>Sharing someone else&apos;s private information (phone, address, ID documents).</li>
      </ul>
    </section>
    <section>
      <h2>What happens</h2>
      <ul>
        <li>Reported content is reviewed by our moderation team.</li>
        <li>Content that breaks these rules is removed; repeated or serious violations lead to suspension or permanent account deletion.</li>
        <li>You can block any user or channel so their content no longer appears for you, and report from the 3-dot menu on any video, comment or profile.</li>
      </ul>
      <p>Only your own original content can ever qualify for future creator programs. Reposted official-channel content is never eligible.</p>
    </section>
  </LegalLayout>
);

export const SnapReelAccountDeletion: React.FC = () => (
  <LegalLayout title="Delete your SnapReel account" lastUpdated={UPDATED}>
    <section>
      <h2>Delete inside the app (fastest)</h2>
      <ol>
        <li>Open SnapReel and log in.</li>
        <li>Go to Settings &gt; Delete account (or Settings &gt; Security &gt; Delete my account).</li>
        <li>Type DELETE and confirm.</li>
      </ol>
      <p>This permanently removes your profile, posts, comments, likes, follows and messages from our server and clears SnapReel data on your phone. It cannot be undone.</p>
    </section>
    <section>
      <h2>Request deletion without the app</h2>
      <p>Email <a href="mailto:creativestackagency513@gmail.com?subject=SnapReel%20account%20deletion%20request">creativestackagency513@gmail.com</a> from the email address of your SnapReel account and ask for account deletion. We will verify ownership of that email and delete the account and its data.</p>
    </section>
    <section>
      <h2>What is deleted</h2>
      <p>Profile, uploaded photos/videos, captions, comments, likes, follows, blocks, notifications and messages. Some records may be kept briefly in backups, and reports needed for safety/legal reasons may be retained as required by law.</p>
    </section>
  </LegalLayout>
);
