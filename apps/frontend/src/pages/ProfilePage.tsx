import { useParams } from "react-router";
import { useCurrentUser } from "../hooks/useAuth";
import { useGetAllUserDecks } from "../hooks/useDecks";
import { ProfilePageSkeleton } from "../components/PageSkeletons";
import ProfilePageComponent from "../components/ProfilePageComponent";

const ProfilePage = () => {
  const { userId } = useParams();
  const { data: user, isLoading: isUserLoading } = useCurrentUser();
  const { data: decks, isLoading: isDecksLoading } = useGetAllUserDecks(
    userId as string,
  );

  const recentDecks = Array.isArray(decks) ? decks.slice(0, 3) : [];

  if (isUserLoading || isDecksLoading) {
    return <ProfilePageSkeleton />;
  }

  return (
    <ProfilePageComponent
      userId={userId as string}
      user={user}
      recentDecks={recentDecks}
    />
  );
};

export default ProfilePage;
