import { Plugin, PluginType, SegmentEvent } from "@segment/analytics-react-native";
import getOrCreateUser from "../user";

export class UserIdPlugin extends Plugin {
  type = PluginType.enrichment;

  async execute(event: SegmentEvent) {
    const { user } = await getOrCreateUser();

    if (user && event) {
      event.userId = user.id;
    }
    return event;
  }
}
