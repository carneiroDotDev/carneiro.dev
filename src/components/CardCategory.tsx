import React from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";

interface CardCategoryProps {
  title: string;
  summary: string;
  date: string;
}

function CardCategory({ title, summary, date }: CardCategoryProps) {
  return (
    <Card className="w-full h-full flex flex-col border-border bg-card text-card-foreground hover:border-foreground/25 hover:shadow-sm transition-[border-color,box-shadow] duration-200">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 text-muted-foreground">
        <p>{summary}</p>
      </CardContent>
      <CardFooter>
        <time
          dateTime={date}
          className="text-xs font-mono tabular-nums text-muted-foreground"
        >
          {date}
        </time>
      </CardFooter>
    </Card>
  );
}

export default CardCategory;
