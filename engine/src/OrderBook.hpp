#pragma once

#include "Order.hpp"
#include <map>
#include <vector>
#include <iostream>
#include <memory>

class OrderBook {
public:
    OrderBook(std::string symbol) : symbol(symbol) {}

    void addOrder(std::shared_ptr<Order> order) {
        if (order->side == Side::BUY) {
            bids[order->price].push_back(order);
        } else {
            asks[order->price].push_back(order);
        }
        match();
    }

    void match() {
        while (!bids.empty() && !asks.empty()) {
            auto bestBidIt = bids.rbegin(); // Highest bid
            auto bestAskIt = asks.begin(); // Lowest ask

            if (bestBidIt->first >= bestAskIt->first) {
                auto& bidList = bestBidIt->second;
                auto& askList = bestAskIt->second;

                if (bidList.empty() || askList.empty()) {
                    // Should not happen if map is maintained correctly
                    break;
                }

                auto& bidOrder = bidList.front();
                auto& askOrder = askList.front();

                double price = askOrder->price; // Price logic can vary (usually execution price is maker's price)
                double quantity = std::min(bidOrder->quantity, askOrder->quantity);

                std::cout << "Trade Executed: " << quantity << " @ " << price << std::endl;

                bidOrder->quantity -= quantity;
                askOrder->quantity -= quantity;

                if (bidOrder->quantity == 0) {
                    bidList.erase(bidList.begin());
                    if (bidList.empty()) {
                        bids.erase(std::next(bestBidIt).base());
                    }
                }

                if (askOrder->quantity == 0) {
                    askList.erase(askList.begin());
                    if (askList.empty()) {
                        asks.erase(bestAskIt);
                    }
                }
            } else {
                break;
            }
        }
    }

private:
    std::string symbol;
    // Price -> List of Orders (for FIFO)
    std::map<double, std::vector<std::shared_ptr<Order>>> bids;
    std::map<double, std::vector<std::shared_ptr<Order>>> asks;
};
