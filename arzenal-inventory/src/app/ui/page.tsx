"use client";

import Button from "@/app/ui/components/Button";
import { Card, CardContent } from "@/app/ui/components/Card";
import Input from "@/app/ui/components/Input";
import Textarea from "@/app/ui/components/Text";

export default function UIComponentsPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 p-8">
      <h1 className="text-3xl font-bold">UI Layout</h1>
      <Card>
        <CardContent className="space-y-4">
          <Input label="Input" placeholder="Type here..." />
          <Textarea
            label="Text Area"
            placeholder="Text goes here..."
            rows={2}
          />
          <div className="flex flex-wrap gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Danger</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
