from collections import defaultdict
from typing import Any
from fastapi import WebSocket


class BookingWebSocketManager:
    """Manages active WebSocket connections per booking room for live tracking, status, and chat."""

    def __init__(self) -> None:
        self._rooms: dict[str, set[WebSocket]] = defaultdict(set)

    async def connect(self, booking_id: str, websocket: WebSocket) -> None:
        await websocket.accept()
        self._rooms[booking_id].add(websocket)

    def disconnect(self, booking_id: str, websocket: WebSocket) -> None:
        if booking_id in self._rooms:
            self._rooms[booking_id].discard(websocket)
            if not self._rooms[booking_id]:
                self._rooms.pop(booking_id, None)

    async def broadcast(self, booking_id: str, event: dict[str, Any]) -> None:
        conns = list(self._rooms.get(booking_id, set()))
        for ws in conns:
            try:
                await ws.send_json(event)
            except Exception:
                self.disconnect(booking_id, ws)


ws_manager = BookingWebSocketManager()
