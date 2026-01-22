import { PostWithResolvedAuthor } from "@/lib/firebase/types";
import { FontAwesome } from "@expo/vector-icons";
import { Image as RNImage } from "react-native";
import { Text, View } from "tamagui";

type PostListItemProps = {
  post: PostWithResolvedAuthor;
};

type FooterButtonProp = {
  text: string;
  icon: React.ComponentProps<typeof FontAwesome>["name"];
};

const FooterButton = ({ text, icon }: FooterButtonProp) => (
  <View flexDirection="row" alignItems="center">
    <FontAwesome name={icon} size={16} color="gray" />
    <Text marginLeft="$1.5" color="$gray11" fontWeight="600">
      {text}
    </Text>
  </View>
);

const PostListItem = ({ post }: PostListItemProps) => {
  return (
    <View
      backgroundColor="white"
      maxWidth={600}
      width="100%"
      alignSelf="center"
    >
      <View flexDirection="row" alignItems="center" padding="$2.5">
        <RNImage
          source={{ uri: post.author.image }}
          style={{
            width: 50,
            aspectRatio: 1,
            borderRadius: 25,
            marginRight: 10,
          }}
        />
        <View>
          <Text fontWeight="600" marginBottom="$1.25">
            {post.author.name}
          </Text>
        </View>
      </View>

      <Text margin="$2.5" marginTop={0}>
        {post.content}
      </Text>
      {post.image && (
        <RNImage
          source={{ uri: post.image }}
          style={{ width: "100%", aspectRatio: 1 }}
        />
      )}

      <View
        flexDirection="row"
        justifyContent="space-around"
        paddingVertical="$2.5"
        borderTopWidth={1}
        borderColor="$gray6"
      >
        <FooterButton text="Like" icon="thumbs-o-up" />
        <FooterButton text="Comment" icon="comment-o" />
        <FooterButton text="Share" icon="share" />
      </View>
    </View>
  );
};

export default PostListItem;
