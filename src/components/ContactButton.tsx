import { Button, type ButtonProps } from "@mantine/core";

export function ContactButton(props: ButtonProps) {
  return <Button {...props} component="a" href="mailto:contact@sanyya.ai" size="md" variant="outline" className="sy-secondary">Talk to us</Button>;
}