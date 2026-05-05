import React from "react";
import { Row, Col } from "antd";

const TripSchedule = ({ filteredTripSchedule }) => {
  const lengthTrip = filteredTripSchedule.length;
  const renderTripCard = Array.from({ length: Math.ceil(lengthTrip / 3) });

  return (
    <div className="w-full mt-6 flex flex-col gap-4 overflow-auto">
      <Row className="schedule-card font-medium">
        <Col style={{ flex: "1 1 auto" }}>Tuyến xe</Col>
        <Col className="ant-col-2">Loại xe</Col>
        <Col className="ant-col-3">Quãng đường</Col>
        <Col className="ant-col-4">Thời gian hành trình</Col>
        <Col className="ant-col-2">Giá vé</Col>
      </Row>

      {renderTripCard.map((_, index) => {
        return (
          <Row className="font-medium">
            <Col className="ant-col-24">
              <div className="schedule-card  flex w-full flex-col gap-[6px] text-left">
                {filteredTripSchedule
                  .slice(index * 3, index * 3 + 3)
                  .map((trip) => (
                    <Row className="items-center" key={trip.id}>
                      <Col style={{ flex: "1 1 auto" }} className="text-orange">
                        {trip.fromLocation} - {trip.toLocation}
                      </Col>
                      <Col className="ant-col-2">{trip.busType}</Col>
                      <Col className="ant-col-3">{trip.distance}</Col>
                      <Col className="ant-col-4">{trip.duration}</Col>
                      <Col className="ant-col-2">{trip.price}</Col>
                    </Row>
                  ))}
              </div>
            </Col>
          </Row>
        );
      })}
    </div>
  );
};

export default TripSchedule;
