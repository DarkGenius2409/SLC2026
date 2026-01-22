import { Award } from "@/lib/firebase/types";
import { Text, View } from "tamagui";

type AwardsListItemProps = {
  award: Award;
};
const AwardsListItem = ({ award }: AwardsListItemProps) => {
  return (
    <View
      padding="$1.25"
      paddingBottom="$2.5"
      marginBottom="$2.5"
      borderBottomWidth={0.5}
      borderColor="$gray6"
      flexDirection="row"
      alignItems="center"
    >
      {/* <RNImage
        source={{ uri: award.companyImage }}
        style={{ width: 50, aspectRatio: 1, marginRight: 5 }}
      /> */}
      <View>
        <Text fontSize="$4" fontWeight="500">
          {award.title}
        </Text>
      </View>
    </View>
  );
};

export default AwardsListItem;
