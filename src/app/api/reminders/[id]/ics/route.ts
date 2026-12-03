import { currentActor } from "@/server/session";
import { getReminder } from "@/server/reminders";
import { toCalendarFile } from "@/lib/reminders";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const reminder = await getReminder(await currentActor(), (await params).id);
    return new Response(toCalendarFile(reminder), {
      headers: {
        "Content-Type": "text/calendar; charset=utf-8",
        "Content-Disposition":
          'attachment; filename="paletteplate-reminder.ics"',
        "Cache-Control": "private, no-store",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
