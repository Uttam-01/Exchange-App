#pragma once

#include "Order.hpp"
#include "Trade.hpp"
#include <map>
#include <vector>
#include <iostream>
#include <memory>

class OrderBook {
public:
    OrderBook(std::string symbol) : symbol(symbol) {}

    std::vector<Trade> addOrder(std::shared_ptr<Order> order) {
        std::vector<Trade> trades;
        
        if (order->side == Side::BUY) {
            // Match against Asks (Lowest first)
            while (order->quantity > 0 && !asks.empty()) {
                auto bestAskIt = asks.begin();
                auto& askList = bestAskIt->second;
                
                if (askList.empty()) {
                    asks.erase(bestAskIt);
                    continue;
                }

                auto& askOrder = askList.front();
                
                // Check if price crosses
                if (order->price < askOrder->price) {
                    break;
                }

                // Match
                double matchPrice = askOrder->price; // Maker's price
                double quantity = std::min(order->quantity, askOrder->quantity);
                
                trades.push_back({order->id, askOrder->id, matchPrice, quantity});
                std::cout << "Trade Executed: " << quantity << " @ " << matchPrice << std::endl;

                order->quantity -= quantity;
                askOrder->quantity -= quantity;

                if (askOrder->quantity == 0) {
                    askList.erase(askList.begin());
                    if (askList.empty()) {
                        asks.erase(bestAskIt);
                    }
                }
            }

            // If not fully filled, add remainder to Bids
            if (order->quantity > 0) {
                bids[order->price].push_back(order);
            }

        } else {
            // Match against Bids (Highest first)
            while (order->quantity > 0 && !bids.empty()) {
                auto bestBidIt = bids.rbegin();
                auto& bidList = bestBidIt->second;

                if (bidList.empty()) {
                    bids.erase(std::next(bestBidIt).base());
                    continue;
                }

                auto& bidOrder = bidList.front();

                if (order->price > bidOrder->price) {
                    break;
                }

                double matchPrice = bidOrder->price; // Maker's price
                double quantity = std::min(order->quantity, bidOrder->quantity);

                trades.push_back({bidOrder->id, order->id, matchPrice, quantity});
                std::cout << "Trade Executed: " << quantity << " @ " << matchPrice << std::endl;

                order->quantity -= quantity;
                bidOrder->quantity -= quantity;

                if (bidOrder->quantity == 0) {
                    bidList.erase(bidList.begin());
                    if (bidList.empty()) {
                        bids.erase(std::next(bestBidIt).base());
                    }
                }
            }

             if (order->quantity > 0) {
                asks[order->price].push_back(order);
            }
        }
        
        return trades;
    }

    std::vector<Trade> match() {
        // Deprecated, logic moved to addOrder
        return {}; 
    }

private:
    std::string symbol;
    // Price -> List of Orders (for FIFO)
    std::map<double, std::vector<std::shared_ptr<Order>>> bids;
    std::map<double, std::vector<std::shared_ptr<Order>>> asks;
};
