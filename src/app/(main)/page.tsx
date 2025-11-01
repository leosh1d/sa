'use client'
import {Container, VStack} from "@chakra-ui/react";
import {EventCard} from "@/components/events/eventCard";
import {EventCarousel} from "@/components/events/eventCarousel";
import {PromoSection} from "@/components/promoSection";

export default function Home() {
    return (
        <Container maxW='container.xl' minH='100vh'>
            <VStack w='full'>
                <EventCard active eventType={'drbi'} title={'день рождения бизнес информатики'}
                           description={'Наша миссия — создавать яркие и запоминающиеся события, объединяющие студентов, вдохновляя их на развитие, общение и веселье. Мы стремимся предлагать уникальные тематические мероприятия, которые открывают новые горизонты и укрепляют сообщество через творчество и активное участие'}
                           href={'/drbi'}/>
                <PromoSection/>
                <EventCarousel/>
            </VStack>
        </Container>

    );
}
