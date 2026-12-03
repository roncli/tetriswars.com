import BadGatewayView from "../../public/views/502"
import BadRequestView from "../../public/views/400"
import Encoding from "../../public/js/common/encoding"
import ForbiddenView from "../../public/views/403"
import GameConsistencyDuelView from "../../public/views/game/consistencyDuel/index"
import GameConsistencyDuelPlayerView from "../../public/views/game/consistencyDuel/player"
import GameConsistencyDuelScoresView from "../../public/views/game/consistencyDuel/scores"
import HomeView from "../../public/views/home"
import IndexView from "../../public/views/index"
import MethodNotAllowedView from "../../public/views/405"
import NotFoundView from "../../public/views/404"
import ServerErrorView from "../../public/views/500"
import StreamCountdownView from "../../public/views/stream/countdown"
import StreamCountdownWidget from "../../public/js/stream/countdown"
import StreamEventView from "../../public/views/stream/event"
import StreamEventWidget from "../../public/js/stream/event"
import StreamWidgetView from "../../public/views/stream/widget"
import StreamersView from "../../public/views/streamers"
import StreamersTwitchView from "../../public/views/streamers/twitch"
import UnauthorizedView from "../../public/views/401"

export {}

declare global {
    interface Window {
        BadGatewayView: typeof BadGatewayView
        BadRequestView: typeof BadRequestView
        Encoding: typeof Encoding
        ForbiddenView: typeof ForbiddenView
        GameConsistencyDuelView: typeof GameConsistencyDuelView
        GameConsistencyDuelPlayerView: typeof GameConsistencyDuelPlayerView
        GameConsistencyDuelScoresView: typeof GameConsistencyDuelScoresView
        HomeView: typeof HomeView
        IndexView: typeof IndexView
        MethodNotAllowedView: typeof MethodNotAllowedView
        NotFoundView: typeof NotFoundView
        ServerErrorView: typeof ServerErrorView
        StreamCountdownView: typeof StreamCountdownView
        StreamCountdownWidget: typeof StreamCountdownWidget
        StreamEventView: typeof StreamEventView
        StreamEventWidget: typeof StreamEventWidget
        StreamWidgetView: typeof StreamWidgetView
        StreamersView: typeof StreamersView
        StreamersTwitchView: typeof StreamersTwitchView
        UnauthorizedView: typeof UnauthorizedView
    }
}
