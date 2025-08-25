import{
  Html,
  Head,
  Font,
  Preview,
  Row,
  Section,
  Text,
  Button,

} from '@react-email/components';

interface VerificationEmailProps{
  username:string;
  otp:string;
}

export default function VerificationEmail({username,otp
} :VerificationEmailProps){
  return(
    <html lang="en" dir="ltr" >
    <head>
    <title>verification code</title>
    </head>
    <Preview>here$apos:s your verification code:{otp} </Preview>
    <section><Row>
    <Text>thankyou for registration please use the followin varification code to complete registration
    </Text>
    </Row>
    <Row>
    <Text>{otp}
    </Text>
    </Row>
    <Row>
    <Text>if you did not request this code ignore this emai
    </Text>
    </Row>
    </section>


    </html>
  );
}
