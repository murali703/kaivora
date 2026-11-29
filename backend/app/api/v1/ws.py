from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from app.core.ws_manager import ws_manager

router = APIRouter(tags=["WebSockets"])


@router.websocket("/ws/bookings/{booking_id}")
async def booking_realtime_ws(websocket: WebSocket, booking_id: str):
    await ws_manager.connect(booking_id, websocket)
    await websocket.send_json({"type": "connected", "booking_id": booking_id})
    try:
        while True:
            payload = await websocket.receive_json()
            await ws_manager.broadcast(booking_id, {"booking_id": booking_id, **payload})
    except WebSocketDisconnect:
        ws_manager.disconnect(booking_id, websocket)
