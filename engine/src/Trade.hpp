#pragma once

#include <cstdint>
#include <string>

struct Trade {
    uint64_t makerOrderId;
    uint64_t takerOrderId;
    double price;
    double quantity;
    uint64_t timestamp;
};
